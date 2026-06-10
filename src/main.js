import { render } from './frontend.js';
import { getState } from './state.js';


const bootstrapApplication = () => {
    try {
        const initialState = getState();
        render(initialState);
        console.log('Sudoku application successfully initialized.');
    } catch (error) {
        console.error('Failed to initialize the Sudoku application:', error);
    }
};


if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootstrapApplication);
}
else {
    bootstrapApplication();
}
