const display = document.querySelector('#display');
const buttons = document.querySelector('.buttons');
const powerButton = document.querySelector('.on-off');

let currentFormula = '';
let isPowerOn = true;
let isCalculated = false;

powerButton.classList.add('on');

function togglePower() {
    isPowerOn = !isPowerOn;
    currentFormula = '';
    isCalculated = false;
    display.value = isPowerOn ? '0' : '';
    display.style.backgroundColor = isPowerOn ? '#222' : '#111';
    powerButton.classList.toggle('on', isPowerOn);
    document.querySelectorAll('.buttons button:not(.on-off)').forEach((button) => {
        button.disabled = !isPowerOn;
    });
}

function clearDisplay() {
    if (!isPowerOn) return;
    currentFormula = '';
    isCalculated = false;
    display.value = '0';
}

function appendNumber(number) {
    if (!isPowerOn) return;
    if (isCalculated) {
        currentFormula = '';
        isCalculated = false;
    }
    const lastNumber = currentFormula.split(' ').at(-1);
    if (number === '.' && lastNumber.includes('.')) return;
    if (number === '.' && (lastNumber === '' || /^[+*/-]$/.test(lastNumber))) {
        currentFormula += '0';
    }
    if (number !== '.' && (currentFormula === '0' || currentFormula.endsWith(' 0'))) {
        currentFormula = currentFormula.slice(0, -1);
    }
    currentFormula += number;
    display.value = currentFormula;
}

function appendOperator(operator) {
    if (!isPowerOn) return;
    if (!currentFormula) currentFormula = '0';
    currentFormula = currentFormula.trimEnd();
    // 연산자가 연속으로 입력되면 마지막 연산자를 교체합니다.
    if (/ [ +*/-]$/.test(currentFormula)) {
        currentFormula = currentFormula.slice(0, -2);
    }
    currentFormula += ' ' + operator + ' ';
    isCalculated = false;
    display.value = currentFormula;
}

function calculate(formula) {
    const tokens = formula.trim().split(/\s+/);
    if (tokens.length % 2 === 0) throw new Error('Error');
    const values = [Number(tokens[0])];
    if (!Number.isFinite(values[0])) throw new Error('Error');

    // 곱셈과 나눗셈을 먼저 묶습니다.
    for (let i = 1; i < tokens.length; i += 2) {
        const operator = tokens[i];
        const number = Number(tokens[i + 1]);
        if (!Number.isFinite(number)) throw new Error('Error');
        if (operator === '*' || operator === '/') {
            if (operator === '/' && number === 0) throw new Error('DivBy0');
            const left = values.pop();
            values.push(operator === '*' ? left * number : left / number);
        } else if (operator === '+' || operator === '-') {
            values.push(operator, number);
        } else {
            throw new Error('Error');
        }
    }
    let result = values[0];
    for (let i = 1; i < values.length; i += 2) {
        result = values[i] === '+' ? result + values[i + 1] : result - values[i + 1];
    }
    if (!Number.isFinite(result)) throw new Error('Error');
    return result;
}

function performCalculate() {
    if (!isPowerOn || !currentFormula || currentFormula.endsWith(' ')) return;
    try {
        const result = calculate(currentFormula);
        currentFormula = String(result);
        display.value = currentFormula;
    } catch (error) {
        display.value = error.message;
        currentFormula = '';
    }
    isCalculated = true;
}

// 버튼 영역의 클릭 이벤트를 받아 버튼 종류에 맞는 함수를 실행합니다.
buttons.addEventListener('click', (event) => {
    const button = event.target.closest('button[data-action]');
    if (!button || !buttons.contains(button) || button.disabled) return;
    const action = button.dataset.action;
    if (action === 'power') togglePower();
    else if (action === 'clear') clearDisplay();
    else if (action === 'number') appendNumber(button.dataset.value);
    else if (action === 'operator') appendOperator(button.dataset.value);
    else if (action === 'enter') performCalculate();
});
