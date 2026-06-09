import { isBoardValid, solveBoard } from './logic.js';
import { render as updateUserInterface } from './frontend.js';

export const APPLICATION_STATES = { 
    EDIT: 'EDIT', 
    SOLVED: 'SOLVED', 
    ERROR: 'ERROR' 
};

const stateHistory = [
    {
        status: APPLICATION_STATES.EDIT,
        board: Array(81).fill(0),
        initialBoard: Array(81).fill(0),
    }
];

export const getState = () => {
    const currentState = stateHistory[stateHistory.length - 1];
    return {
        ...currentState,
        board: [...currentState.board],
        initialBoard: [...currentState.initialBoard],
    };
};

const commitStateUpdate = (nextState) => {
    stateHistory.push(nextState);
    updateUserInterface(getState());
};

export const actions = {
    updateCell: (targetIndex, newValue) => {
        const currentState = getState();
        
        if (currentState.status !== APPLICATION_STATES.EDIT) return;
        if (newValue < 0 || newValue > 9) return;
        
        const nextBoard = currentState.board.map((cellValue, cellIndex) => 
            cellIndex === targetIndex ? newValue : cellValue
        );
        
        commitStateUpdate({ ...currentState, board: nextBoard });
    },

    triggerSolve: () => {
        const currentState = getState();
        
        if (!isBoardValid(currentState.board)) {
            commitStateUpdate({ ...currentState, status: APPLICATION_STATES.ERROR });
            return;
        }
        
        const solvedBoardLayout = solveBoard(currentState.board);
        if (solvedBoardLayout) {
            commitStateUpdate({
                status: APPLICATION_STATES.SOLVED,
                board: solvedBoardLayout,
                initialBoard: [...currentState.board],
            });
        } 
        else {
            commitStateUpdate({ ...currentState, status: APPLICATION_STATES.ERROR });
        }
    },

    reset: () =>
        commitStateUpdate({
            status: APPLICATION_STATES.EDIT,
            board: Array(81).fill(0),
            initialBoard: Array(81).fill(0),
        }),

    fixErrors: () => {
        const currentState = getState();
        commitStateUpdate({ ...currentState, status: APPLICATION_STATES.EDIT });
    },
};
