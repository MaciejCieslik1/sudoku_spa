import { actions, APPLICATION_STATES } from './state.js';

let isInitialized = false;

const getCellClasses = (status, value, isInitial) => {
    let classes = ['cell'];
    if (status === APPLICATION_STATES.SOLVED) {
        classes.push(isInitial ? 'initial-value' : 'solved-value');
    }
    if (status === APPLICATION_STATES.ERROR) {
        classes.push('error-value');
    }
    return classes.join(' ');
};

const initDOM = () => {
    const app = document.getElementById('app') || document.body;
    if (app === document.body) {
        const container = document.createElement('div');
        container.id = 'app';
        document.body.appendChild(container);
    }

    const appContainer = document.getElementById('app');
    appContainer.innerHTML = `
        <div class="sudoku-container">
            <div class="header">
                <h1>Sudoku Solver</h1>
                <div id="status-indicator"></div>
            </div>
            <div id="sudoku-grid" class="grid"></div>
            <div id="controls" class="controls"></div>
        </div>
    `;
    
    const grid = document.getElementById('sudoku-grid');
    
    for (let i = 0; i < 81; i++) {
        const input = document.createElement('input');
        input.type = 'number';
        input.min = 1;
        input.max = 9;
        input.dataset.index = i;
        input.className = 'cell';

        input.addEventListener('input', (event) => {
            const val = event.target.value === '' ? 0 : parseInt(event.target.value, 10);
            if (val >= 0 && val <= 9) {
                actions.updateCell(i, val);
            } 
            else {
                event.target.value = '';
            }
        });
        
        grid.appendChild(input);
    }
    
    isInitialized = true;
};

export const render = (state) => {
    if (!isInitialized) initDOM();

    const grid = document.getElementById('sudoku-grid');
    const controls = document.getElementById('controls');
    const statusIndicator = document.getElementById('status-indicator');

    grid.className = `grid state-${state.status.toLowerCase()}`;
    statusIndicator.textContent = `Current State: ${state.status}`;
    statusIndicator.className = `status-${state.status.toLowerCase()}`;

    const cells = grid.querySelectorAll('.cell');
    cells.forEach((cell, index) => {
        const value = state.board[index];
        const isInitial = state.initialBoard[index] !== 0;
        
        cell.value = value === 0 ? '' : value;

        cell.className = getCellClasses(state.status, value, isInitial);
        
        if (state.status === APPLICATION_STATES.EDIT) {
            cell.readOnly = false;
        } 
        else {
            cell.readOnly = true; 
        }
    });

    controls.innerHTML = '';
    const button = document.createElement('button');
    button.className = 'action-btn';
    
    switch (state.status) {
        case APPLICATION_STATES.EDIT:
            button.textContent = 'Solve Sudoku';
            button.onclick = actions.triggerSolve;
            break;
        case APPLICATION_STATES.SOLVED:
            button.textContent = 'Reset Board';
            button.onclick = actions.reset;
            break;
        case APPLICATION_STATES.ERROR:
            button.textContent = 'Fix Errors';
            button.onclick = actions.fixErrors;
            break;
    }
    
    controls.appendChild(button);
};
