Chess Move Calculator
A simple console program to calculate possible moves for a chess piece on an empty board.

Setup
Install Node.js: Make sure you have Node.js installed on your computer.

Save Files: Place chess_app.js and chess_app.test.js in the same folder.

How to Run
Open your terminal, go to the folder where you saved the files, and use the following command:

node chess_app.js <Piece> <Position>

Examples:

node chess_app.js King D5

Output:
C4, C5, C6, D4, D6, E4, E5, E6

node chess_app.js Pawn A7

Output:
A8

How to Run Tests
To make sure the program is working correctly, run the test file from your terminal:

node chess_app.test.js

If everything is correct, it will print a success message.

Assumptions
The board is always empty.

The Pawn only moves one square forward. Special moves (like capturing or moving two squares) are not included.

The program only calculates moves for the Pawn, King, and Queen.
