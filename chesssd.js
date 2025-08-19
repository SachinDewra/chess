/**
 * Chess Move Calculator
 *
 * A simple command-line tool to calculate possible chess moves.
 */

var Board = {
    COLS: 'ABCDEFGH',
    ROWS: '12345678',

    // Checks if a square is on the board
    isValid: function(col, row) {
        return col >= 0 && col < 8 && row >= 0 && row < 8;
    },

    // Converts a name like "E4" to coordinates
    getCoords: function(name) {
        if (typeof name !== 'string' || name.length !== 2) {
            return null;
        }
        var col = this.COLS.indexOf(name[0].toUpperCase());
        var row = this.ROWS.indexOf(name[1]);

        if (col === -1 || row === -1) {
            return null;
        }
        return { col: col, row: row };
    },

    // Converts coordinates back to a name
    getName: function(col, row) {
        return this.COLS[col] + this.ROWS[row];
    }
};

// --- Piece Definitions ---

// Base piece object
function Piece(col, row) {
    this.col = col;
    this.row = row;
}

Piece.prototype.getMoves = function() {
    // Should be implemented by child objects
    return [];
};

// Pawn object
function Pawn(col, row) {
    Piece.call(this, col, row);
}
Pawn.prototype = Object.create(Piece.prototype);
Pawn.prototype.constructor = Pawn;
Pawn.prototype.getMoves = function() {
    var moves = [];
    var nextRow = this.row + 1; // Pawn moves one step forward
    if (Board.isValid(this.col, nextRow)) {
        moves.push({ col: this.col, row: nextRow });
    }
    return moves;
};

// King object
function King(col, row) {
    Piece.call(this, col, row);
}
King.prototype = Object.create(Piece.prototype);
King.prototype.constructor = King;
King.prototype.getMoves = function() {
    var moves = [];
    var directions = [[-1, -1], [-1, 0], [-1, 1], [0, -1], [0, 1], [1, -1], [1, 0], [1, 1]];
    for (var i = 0; i < directions.length; i++) {
        var newCol = this.col + directions[i][0];
        var newRow = this.row + directions[i][1];
        if (Board.isValid(newCol, newRow)) {
            moves.push({ col: newCol, row: newRow });
        }
    }
    return moves;
};

// Queen object
function Queen(col, row) {
    Piece.call(this, col, row);
}
Queen.prototype = Object.create(Piece.prototype);
Queen.prototype.constructor = Queen;
Queen.prototype.getMoves = function() {
    var moves = [];
    var directions = [[-1, -1], [-1, 0], [-1, 1], [0, -1], [0, 1], [1, -1], [1, 0], [1, 1]];
    for (var i = 0; i < directions.length; i++) {
        var dc = directions[i][0];
        var dr = directions[i][1];
        var currentCol = this.col + dc;
        var currentRow = this.row + dr;
        while (Board.isValid(currentCol, currentRow)) {
            moves.push({ col: currentCol, row: currentRow });
            currentCol += dc;
            currentRow += dr;
        }
    }
    return moves;
};

// A simple way to create the correct piece object
var pieceFactory = {
    'pawn': Pawn,
    'king': King,
    'queen': Queen
};

// --- Main Program ---

function run() {
    var args = process.argv.slice(2);
    if (args.length !== 2) {
        console.error("Error: Please provide the piece type and its position.");
        console.error("Example: node chess_app.js Queen E4");
        return;
    }

    var pieceType = args[0].toLowerCase();
    var position = args[1];
    var coords = Board.getCoords(position);

    if (!coords) {
        console.error("Error: Invalid position '" + position + "'.");
        return;
    }

    var PieceClass = pieceFactory[pieceType];
    if (!PieceClass) {
        console.error("Error: Unknown piece type '" + args[0] + "'.");
        return;
    }

    var piece = new PieceClass(coords.col, coords.row);
    var moves = piece.getMoves();
    
    var moveNames = moves.map(function(move) {
        return Board.getName(move.col, move.row);
    }).sort();

    if (moveNames.length > 0) {
        console.log(moveNames.join(', '));
    } else {
        console.log('No possible moves.');
    }
}

// Only run the main function if this file is executed directly
if (require.main === module) {
    run();
}

// Export for testing
module.exports = {
    Board: Board,
    Pawn: Pawn,
    King: King,
    Queen: Queen
};