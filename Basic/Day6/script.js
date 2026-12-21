
const display = document.getElementById("display");

let firstNumber = null;
let operator = null;
let waitingForSecondNumber = false;

function appendNumber(number) {
    if (display.value === "Error" || waitingForSecondNumber) {
        display.value = number;
        waitingForSecondNumber = false;
    } else if (display.value === "0") {
        display.value = number;
    } else {
        display.value += number;
    }
}

function appendDecimal() {
    if (display.value === "Error" || waitingForSecondNumber) {
        display.value = "0.";
        waitingForSecondNumber = false;
    } else if (!display.value.includes(".")) {
        display.value += ".";
    }
}

function appendOperator(op) {
    if (display.value === "Error") return;

    if (operator !== null && !waitingForSecondNumber) {
        calculate();
        if (display.value === "Error") return;
    }

    firstNumber = Number(display.value);
    operator = op;
    waitingForSecondNumber = true;
}

function calculate() {
    if (operator === null || waitingForSecondNumber) return;

    const secondNumber = Number(display.value);
    let result;

    switch (operator) {
        case "+":
            result = firstNumber + secondNumber;
            break;
        case "-":
            result = firstNumber - secondNumber;
            break;
        case "*":
            result = firstNumber * secondNumber;
            break;
        case "/":
            result = secondNumber === 0
                ? "Error"
                : firstNumber / secondNumber;
            break;
    }

    display.value = typeof result === "number"
        ? String(Number(result.toPrecision(12)))
        : result;

    firstNumber = null;
    operator = null;
    waitingForSecondNumber = true;
}

function clearDisplay() {
    display.value = "0";
    firstNumber = null;
    operator = null;
    waitingForSecondNumber = false;
}
