import { actions, APPLICATION_STATES } from './state.js';

const getCellClasses = (status, isInitial) => {
    const extraClass = 
        status === APPLICATION_STATES.SOLVED ? (isInitial ? 'initial-value' : 'solved-value') :
        status === APPLICATION_STATES.ERROR ? 'error-value' : 
        '';
    
    return ['cell', extraClass].filter(Boolean).join(' ');
};

const isDOMInitialized = () => !!document.getElementById('sudoku-grid');

const initDOM = () => {
    const app = document.getElementById('app') || document.body;
    if (!document.getElementById('app')) {
        const container = document.createElement('div');
        container.id = 'app';
        document.body.appendChild(container);
    }

    const appContainer = document.getElementById('app');
    
    const cellInputsHTML = Array.from({ length: 81 }, (_, i) => 
        `<input type="number" min="1" max="9" data-index="${i}" class="cell" />`
    ).join('');

    appContainer.innerHTML = `
        <div class="sudoku-container">
            <div class="header">
                <h1>Sudoku Solver</h1>
                <div id="status-indicator"></div>
            </div>
            <div id="sudoku-grid" class="grid">${cellInputsHTML}</div>
            <div id="controls" class="controls"></div>
        </div>
    `;
    
    document.getElementById('sudoku-grid').addEventListener('input', (event) => {
        if (event.target.matches('.cell')) {
            const index = parseInt(event.target.dataset.index, 10);
            const val = event.target.value === '' ? 0 : parseInt(event.target.value, 10);
            
            if (val >= 0 && val <= 9) {
                actions.updateCell(index, val);
            } else {
                event.target.value = '';
            }
        }
    });
};

const getButtonConfig = (status) => {
    switch (status) {
        case APPLICATION_STATES.EDIT:
            return { text: 'Solve Sudoku', action: actions.triggerSolve };
        case APPLICATION_STATES.SOLVED:
            return { text: 'Reset Board', action: actions.reset };
        case APPLICATION_STATES.ERROR:
            return { text: 'Fix Errors', action: actions.fixErrors };
        default:
            return { text: '', action: () => {} };
    }
};

export const render = (state) => {
    if (!isDOMInitialized()) initDOM();

    const grid = document.getElementById('sudoku-grid');
    const controls = document.getElementById('controls');
    const statusIndicator = document.getElementById('status-indicator');

    grid.className = `grid state-${state.status.toLowerCase()}`;
    statusIndicator.textContent = `Current State: ${state.status}`;
    statusIndicator.className = `status-${state.status.toLowerCase()}`;

    grid.querySelectorAll('.cell').forEach((cell, index) => {
        const value = state.board[index];
        const isInitial = state.initialBoard[index] !== 0;
        
        cell.value = value === 0 ? '' : value;
        cell.className = getCellClasses(state.status, isInitial);
        cell.readOnly = state.status !== APPLICATION_STATES.EDIT;
    });

    controls.innerHTML = '';
    const btnConfig = getButtonConfig(state.status);
    const button = document.createElement('button');
    button.className = 'action-btn';
    button.textContent = btnConfig.text;
    button.onclick = btnConfig.action;
    
    controls.appendChild(button);
};
