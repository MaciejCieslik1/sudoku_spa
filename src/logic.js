const ROW_SIZE = 9;
const BOX_SIZE = 3;

export const getRow = (index) => Math.floor(index / ROW_SIZE);
export const getColumn = (index) => index % ROW_SIZE;
export const getBox = (index) => {
    return Math.floor(getRow(index) / BOX_SIZE) * BOX_SIZE + Math.floor(getColumn(index) / BOX_SIZE);
};

export const isValidMove = (board, targetIndex, targetValue) => {
    const row = getRow(targetIndex);
    const column = getColumn(targetIndex);
    const box = getBox(targetIndex);
    return !board.some((value, index) => {
        if (index === targetIndex || value === 0 || value !== targetValue) return false;
        return getRow(index) === row || getColumn(index) === column || getBox(index) === box;
    });
};

export const isBoardValid = (board) => {
    return board.every((value, index) => value === 0 || isValidMove(board, index, value));
};

const getCandidates = (board, index) => {
    return board[index] === 0 ? [1, 2, 3, 4, 5, 6, 7, 8, 9].filter((number) => isValidMove(board, index, number)) : [];
};

export const solveBoard = (board) => {
    const emptyCells = board.reduce((acc, value, index) => {
        if (value !== 0) return acc;
        const candidates = getCandidates(board, index);
        return [...acc, { index, candidates }];
    }, []);

    if (emptyCells.length === 0) return board;

    const { index, candidates } = emptyCells.reduce((min, cell) =>
        cell.candidates.length < min.candidates.length ? cell : min
    );

    if (candidates.length === 0) return null;

    return candidates.reduce((result, candidate) => {
        if (result !== null) return result;
        const nextBoard = board.map((currentValue, currentIndex) => currentIndex === index ? candidate : currentValue);
        return solveBoard(nextBoard);
    }, null);
};
