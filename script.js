let operands = [], last = null;
let cleared = false;

const buttonsContainer = document.getElementById('buttons');
const resultDiv = document.querySelector('.disp');


for (let i = 0; i < 10; i++) {
    const button = document.createElement('button');
    button.textContent = i;
    button.addEventListener('click', () => {
        if (cleared) {
            resultDiv.textContent = '';
            cleared = false;
        }
        if (resultDiv.textContent === 'Result') {
            resultDiv.textContent = '';
        }
        else if (operands[operands.length - 1] === '+' || operands[operands.length - 1] === '-' || operands[operands.length - 1] === '/' || operands[operands.length - 1] === '*') {
            resultDiv.textContent = '';
        }
        resultDiv.textContent += `${i}`;
        cleared = false;
        last = 'i';
    });
    buttonsContainer.appendChild(button);
}


const decimal = document.createElement('button');
decimal.textContent = '.';
decimal.addEventListener('click', () => {
    if (resultDiv.textContent === 'Result') {
        resultDiv.textContent = '';
    }
    else if (operands[operands.length - 1] === '+' || operands[operands.length - 1] === '-' || operands[operands.length - 1] === '/' || operands[operands.length - 1] === '*') {
        resultDiv.textContent = '';
    }
    resultDiv.textContent += '.';
    last = '.';
});
buttonsContainer.appendChild(decimal);


function createOperatorButton(symbol) {
    const btn = document.createElement('button');
    btn.textContent = symbol;
    btn.addEventListener('click', () => {
        if (last === symbol) return;
        if (resultDiv.textContent !== 'Result' && last !== '=') {
            operands.push(parseFloat(resultDiv.textContent));
        }
        if (['+', '-', '*', '/'].includes(operands[operands.length - 1])) {
            operands.pop();
        }
        if (operands.length === 3) {
            compute(resultDiv);
        }
        operands.push(symbol);
        last = symbol;
    });
    buttonsContainer.appendChild(btn);
}

createOperatorButton('+');
createOperatorButton('-');
createOperatorButton('*');
createOperatorButton('/');


const equal = document.createElement('button');
equal.textContent = '=';
equal.addEventListener('click', () => {
    if (resultDiv.textContent !== 'Result') {
        operands.push(parseFloat(resultDiv.textContent));
    }
    compute(resultDiv);
    cleared = true;
    last = '=';
});
buttonsContainer.appendChild(equal);


const clear = document.createElement('button');
clear.textContent = 'Clear';
clear.addEventListener('click', () => {
    cleared = true;
    resultDiv.textContent = 'Result';
    operands = [];
});
buttonsContainer.appendChild(clear);


function compute(resultDiv) {
    let res = operands[0];
    for (let i = 1; i < operands.length; i++) {
        if (operands[i] === '+') {
            res += operands[i + 1];
        }
        else if (operands[i] === '-') {
            res -= operands[i + 1];
        }
        else if (operands[i] === '*') {
            res *= operands[i + 1];
        }
        else if (operands[i] === '/') {
            if (operands[i + 1] === 0) {
                resultDiv.textContent = 'NaN';
                res = 0;
            } else {
                res /= operands[i + 1];
            }
        }
    }
    res = parseFloat(res.toFixed(2));
    operands = [res];
    resultDiv.textContent = res.toFixed(2);
}


document.querySelectorAll('button').forEach(button => {
    button.classList.add('calculator-buttons');
});
