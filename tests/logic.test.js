import {
    getRow,
    getColumn,
    getBox,
    isValidMove,
    isBoardValid,
    solveBoard
} from '../src/logic';

describe('Sudoku Logic Module', () => {
    const emptyBoard = Array(81).fill(0);
    
    const partialBoard = [
        5, 3, 0, 0, 7, 0, 0, 0, 0,
        6, 0, 0, 1, 9, 5, 0, 0, 0,
        0, 9, 8, 0, 0, 0, 0, 6, 0,
        8, 0, 0, 0, 6, 0, 0, 0, 3,
        4, 0, 0, 8, 0, 3, 0, 0, 1,
        7, 0, 0, 0, 2, 0, 0, 0, 6,
        0, 6, 0, 0, 0, 0, 2, 8, 0,
        0, 0, 0, 4, 1, 9, 0, 0, 5,
        0, 0, 0, 0, 8, 0, 0, 7, 9
    ];

    describe('Coordinate functions', () => {
        it('getRow should return the correct row index (0-8)', () => {
            expect(getRow(0)).toBe(0);
            expect(getRow(8)).toBe(0);
            expect(getRow(9)).toBe(1);
            expect(getRow(40)).toBe(4);
            expect(getRow(80)).toBe(8);
        });

        it('getColumn should return the correct column index (0-8)', () => {
            expect(getColumn(0)).toBe(0);
            expect(getColumn(8)).toBe(8);
            expect(getColumn(9)).toBe(0);
            expect(getColumn(40)).toBe(4);
            expect(getColumn(80)).toBe(8);
        });

        it('getBox should return the correct 3x3 box index (0-8)', () => {
            expect(getBox(0)).toBe(0);
            expect(getBox(3)).toBe(1); 
            expect(getBox(8)).toBe(2);  
            expect(getBox(27)).toBe(3); 
            expect(getBox(40)).toBe(4);
            expect(getBox(80)).toBe(8);  
        });
    });

    describe('isValidMove', () => {
        it('should allow any valid number on an empty board', () => {
            expect(isValidMove(emptyBoard, 0, 5)).toBe(true);
            expect(isValidMove(emptyBoard, 40, 9)).toBe(true);
        });

        it('should return false if there is a row collision', () => {
            const board = [...emptyBoard];
            board[0] = 5; 
            expect(isValidMove(board, 8, 5)).toBe(false); 
        });

        it('should return false if there is a column collision', () => {
            const board = [...emptyBoard];
            board[0] = 5;
            expect(isValidMove(board, 9, 5)).toBe(false);
        });

        it('should return false if there is a box collision', () => {
            const board = [...emptyBoard];
            board[0] = 5;
            expect(isValidMove(board, 10, 5)).toBe(false);
        });

        it('should return true if the same value is strictly replacing itself at the target index', () => {
            const board = [...emptyBoard];
            board[0] = 5;
            expect(isValidMove(board, 0, 5)).toBe(true);
        });
    });

    describe('isBoardValid', () => {
        it('should return true for a completely empty board', () => {
            expect(isBoardValid(emptyBoard)).toBe(true);
        });

        it('should return true for a valid partially filled board', () => {
            expect(isBoardValid(partialBoard)).toBe(true);
        });

        it('should return false if the board contains rule violations', () => {
            const invalidBoard = [...partialBoard];
            invalidBoard[2] = 5; // Causes a row collision with index 0
            expect(isBoardValid(invalidBoard)).toBe(false);
        });
    });

    describe('solveBoard', () => {
        it('should return the identical board if it is already completely solved', () => {
            const solvedBoard = solveBoard([...partialBoard]);
            const result = solveBoard([...solvedBoard]); // Run it again on the solved board
            expect(result).toEqual(solvedBoard);
        });

        it('should successfully solve a valid, solvable board', () => {
            const result = solveBoard([...partialBoard]);
            expect(result).not.toBeNull();
            expect(result).not.toContain(0); // No empty spaces left
            expect(isBoardValid(result)).toBe(true); // The solution must be valid
        });

        it('should return null for an unsolvable board', () => {
            const unsolvableBoard = [...emptyBoard];
            unsolvableBoard[0] = 1;
            unsolvableBoard[1] = 2;
            unsolvableBoard[2] = 3;
            unsolvableBoard[9] = 4;
            unsolvableBoard[10] = 5;
            unsolvableBoard[11] = 6;
            unsolvableBoard[18] = 7;
            unsolvableBoard[19] = 8;
            unsolvableBoard[20] = 9; 
            unsolvableBoard[12] = 1;
            
            const result = solveBoard(unsolvableBoard);
            expect(result).toBeNull();
        });
    });
});