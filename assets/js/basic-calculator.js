// 일반 계산기 모듈
let calcDisplay = '0';
let calcOperator = '';
let calcWaitingForNumber = false;
let calcResult = 0;

function updateDisplay() {
    const displayElement = document.getElementById('calc-display');
    if (displayElement) {
        displayElement.value = calcDisplay;
    }
}

function clearCalculator() {
    calcDisplay = '0';
    calcOperator = '';
    calcWaitingForNumber = false;
    calcResult = 0;
    updateDisplay();
}

function clearEntry() {
    calcDisplay = '0';
    updateDisplay();
}

function deleteLast() {
    if (calcDisplay.length > 1) {
        calcDisplay = calcDisplay.slice(0, -1);
    } else {
        calcDisplay = '0';
    }
    updateDisplay();
}

function appendNumber(number) {
    if (calcWaitingForNumber) {
        calcDisplay = number;
        calcWaitingForNumber = false;
    } else {
        calcDisplay = calcDisplay === '0' ? number : calcDisplay + number;
    }
    updateDisplay();
}

function appendOperator(operator) {
    if (calcOperator !== '' && !calcWaitingForNumber) {
        calculateResult();
    }
    
    calcResult = parseFloat(calcDisplay);
    calcOperator = operator;
    calcWaitingForNumber = true;
    calcDisplay += ' ' + operator + ' ';
    updateDisplay();
}

function calculateResult() {
    if (calcOperator === '' || calcWaitingForNumber) return;
    
    const currentNumber = parseFloat(calcDisplay.split(' ').pop());
    
    switch (calcOperator) {
        case '+':
            calcResult = calcResult + currentNumber;
            break;
        case '-':
            calcResult = calcResult - currentNumber;
            break;
        case '*':
            calcResult = calcResult * currentNumber;
            break;
        case '/':
            if (currentNumber === 0) {
                calcDisplay = '오류: 0으로 나눌 수 없습니다';
                updateDisplay();
                return;
            }
            calcResult = calcResult / currentNumber;
            break;
    }
    
    calcDisplay = calcResult.toString();
    calcOperator = '';
    calcWaitingForNumber = true;
    updateDisplay();
}