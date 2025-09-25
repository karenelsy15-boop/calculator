const input = document.querySelector('.input');
const result = document.querySelector('.result');
const keys = document.querySelector('.keys');

let expression = '';
let lastAns = '';

keys.addEventListener('click', e => {
    if (e.target.matches('button')) {
        const key = e.target;
        const action = key.dataset.key;

        if (!isNaN(action) || action === '.') {
            expression += action;
        }

        if (action === '+' || action === '-' || action === '*' || action === '/') {
            expression += ` ${action} `;
        }

        if (action === '=') {
            try {
                const evalResult = eval(expression.replace(/ /g, ''));
                result.textContent = evalResult;
                lastAns = evalResult;
                expression = '';
            } catch (error) {
                result.textContent = 'Error';
                expression = '';
            }
        }

        if (action === 'C') {
            expression = '';
            result.textContent = '';
        }

        input.textContent = expression;
    }
});