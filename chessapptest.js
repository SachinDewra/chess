var assert = require('assert');
var app = require('./chesssd.js');

// Helper function to make testing easier
function getMoveString(piece) {
    var moves = piece.getMoves();
    return moves.map(function(m) {
        return app.Board.getName(m.col, m.row);
    }).sort().join(', ');
}

console.log('Starting tests...');

// Test 1: King in the center
var king = new app.King(3, 4); // D5
var king_moves = "C4, C5, C6, D4, D6, E4, E5, E6";
assert.strictEqual(getMoveString(king), king_moves, 'Test 1 Failed: King at D5');
console.log('Test 1 Passed.');

// Test 2: King in corner
var king_corner = new app.King(0, 0); // A1
var king_corner_moves = "A2, B1, B2";
assert.strictEqual(getMoveString(king_corner), king_corner_moves, 'Test 2 Failed: King at A1');
console.log('Test 2 Passed.');

// Test 3: Queen in the middle
var queen = new app.Queen(4, 3); // E4
var queen_moves = "A4, A8, B1, B4, B7, C2, C4, C6, D3, D4, D5, E1, E2, E3, E5, E6, E7, E8, F3, F4, F5, G2, G4, G6, H1, H4, H7";
assert.strictEqual(getMoveString(queen), queen_moves, 'Test 3 Failed: Queen at E4');
console.log('Test 3 Passed.');

// Test 4: Pawn with a valid move
var pawn = new app.Pawn(6, 0); // G1
assert.strictEqual(getMoveString(pawn), "G2", 'Test 4 Failed: Pawn at G1');
console.log('Test 4 Passed.');

// Test 5: Pawn at the end of the board (no moves)
var pawn_end = new app.Pawn(3, 7); // D8
assert.strictEqual(getMoveString(pawn_end), "", 'Test 5 Failed: Pawn at D8');
console.log('Test 5 Passed.');

console.log('\nAll tests completed successfully.');
