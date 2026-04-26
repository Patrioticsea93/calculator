function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

function multiply(a, b) {
  return a * b;
}

function divide(a, b) {
  if (b === 0) {
    return "Nice try. Division by 0 is forbidden by the math goblins.";
  }
  return a / b;
}

function roundResult(number) {
  return Math.round(number * 1000) / 1000;
}

function operate(operator, a, b) {
  a = Number(a);
  b = Number(b);

  switch (operator) {
    case "+":
      return roundResult(add(a, b));
    case "-":
      return roundResult(subtract(a, b));
    case "*":
      return roundResult(multiply(a, b));
    case "/":
      return divide(a, b);
    default:
      return null;
  }
}

const displayMain = document.querySelector("#display-main");
const displayTop = document.querySelector("#display-top");
const buttons = document.querySelector(".buttons");

let firstNumber = "";
let secondNumber = "";
let currentOperator = "";
let shouldResetDisplay = false;
let justCalculated = false;

function updateDisplay() {
  if (displayMain.textContent === "") {
    displayMain.textContent = "0";
  }

  if (firstNumber && currentOperator && !secondNumber) {
    displayTop.textContent = `${firstNumber} ${currentOperator}`;
  } else if (firstNumber && currentOperator && secondNumber) {
    displayTop.textContent = `${firstNumber} ${currentOperator} ${secondNumber}`;
  } else {
    displayTop.textContent = "";
  }
}

function clearCalculator() {
  firstNumber = "";
  secondNumber = "";
  currentOperator = "";
  shouldResetDisplay = false;
  justCalculated = false;
  displayMain.textContent = "0";
  displayTop.textContent = "";
}

function appendNumber(number) {
  if (justCalculated && currentOperator === "") {
    clearCalculator();
  }

  if (displayMain.textContent === "0" || shouldResetDisplay) {
    displayMain.textContent = number;
    shouldResetDisplay = false;
  } else {
    displayMain.textContent += number;
  }

  if (currentOperator === "") {
    firstNumber = displayMain.textContent;
  } else {
    secondNumber = displayMain.textContent;
  }

  justCalculated = false;
  updateDisplay();
}

function appendDecimal() {
  if (justCalculated && currentOperator === "") {
    clearCalculator();
  }

  if (shouldResetDisplay) {
    displayMain.textContent = "0.";
    shouldResetDisplay = false;
  } else if (!displayMain.textContent.includes(".")) {
    displayMain.textContent += ".";
  }

  if (currentOperator === "") {
    firstNumber = displayMain.textContent;
  } else {
    secondNumber = displayMain.textContent;
  }

  justCalculated = false;
  updateDisplay();
}

function chooseOperator(operator) {
  if (displayMain.textContent === "Nice try. Division by 0 is forbidden by the math goblins.") {
    return;
  }

  if (firstNumber === "") {
    firstNumber = displayMain.textContent;
  }

  if (currentOperator !== "" && secondNumber !== "") {
    evaluate();
  }

  currentOperator = operator;
  firstNumber = displayMain.textContent;
  shouldResetDisplay = true;
  justCalculated = false;
  updateDisplay();
}

function evaluate() {
  if (currentOperator === "" || shouldResetDisplay) {
    return;
  }

  secondNumber = displayMain.textContent;

  if (secondNumber === "") {
    return;
  }

  const result = operate(currentOperator, firstNumber, secondNumber);

  displayTop.textContent = `${firstNumber} ${currentOperator} ${secondNumber} =`;
  displayMain.textContent = String(result);

  if (typeof result === "string") {
    firstNumber = "";
    secondNumber = "";
    currentOperator = "";
    shouldResetDisplay = true;
    justCalculated = true;
    return;
  }

  firstNumber = String(result);
  secondNumber = "";
  currentOperator = "";
  shouldResetDisplay = true;
  justCalculated = true;
}

function backspace() {
  if (justCalculated || shouldResetDisplay) {
    return;
  }

  if (displayMain.textContent.length === 1) {
    displayMain.textContent = "0";
  } else {
    displayMain.textContent = displayMain.textContent.slice(0, -1);
  }

  if (currentOperator === "") {
    firstNumber = displayMain.textContent;
  } else {
    secondNumber = displayMain.textContent;
  }

  updateDisplay();
}

buttons.addEventListener("click", (event) => {
  const target = event.target;

  if (!target.matches("button")) {
    return;
  }

  const action = target.dataset.action;
  const value = target.dataset.value;

  if (action === "number") {
    appendNumber(value);
  }

  if (action === "decimal") {
    appendDecimal();
  }

  if (action === "operator") {
    chooseOperator(value);
  }

  if (action === "equals") {
    evaluate();
  }

  if (action === "clear") {
    clearCalculator();
  }

  if (action === "backspace") {
    backspace();
  }
});

window.addEventListener("keydown", (event) => {
  if (event.key >= "0" && event.key <= "9") {
    appendNumber(event.key);
  }

  if (event.key === ".") {
    appendDecimal();
  }

  if (event.key === "+" || event.key === "-" || event.key === "*" || event.key === "/") {
    chooseOperator(event.key);
  }

  if (event.key === "Enter" || event.key === "=") {
    event.preventDefault();
    evaluate();
  }

  if (event.key === "Backspace") {
    backspace();
  }

  if (event.key === "Escape" || event.key.toLowerCase() === "c") {
    clearCalculator();
  }
});

clearCalculator();