const display = document.getElementById("display");

let currentInput = "";
let operator = "";
let firstValue = null;

const buttons = document.querySelectorAll(".btn");

buttons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const value = btn.textContent; // what the button shows
    const action = btn.dataset.action; // what the button does (data-action)

    if (btn.classList.contains("number")) {
      appendNumber(value);
    } else if (btn.classList.contains("operator")) {
      chooseOperator(value);
    } else if (action === "equals") {
      calculate();
    } else if (action === "clear") {
      clearAll();
    } else if (action === "back") {
      backspace();
    }
  });
});

function updateDisplay() {
  display.textContent = currentInput || "0";
}

function appendNumber(num) {
  if (num === "." && currentInput.includes(".")) return;

  currentInput += num;

  updateDisplay();
}

function clearAll() {
  currentInput = "";
  operator = "";
  firstValue = null;

  display.textContent = "0";
}

function backspace() {
  currentInput = currentInput.slice(0, -1);

  updateDisplay();
}

function chooseOperator(op) {
  if (currentInput === "") return;

  if (firstValue === null) {
    firstValue = parseFloat(currentInput);
  } else {
    calculate();
  }

  operator = op;
  currentInput = "";
}

function calculate() {
  if (operator === "" || currentInput === "") return;

  let secondValue = parseFloat(currentInput);

  switch (operator) {
    case "+":
      firstValue = firstValue + secondValue;
      break;

    case "−":
      firstValue = firstValue - secondValue;
      break;

    case "×":
      firstValue = firstValue * secondValue;
      break;

    case "÷":
      firstValue = firstValue / secondValue;
      break;
  }

  currentInput = firstValue.toString();
  operator = "";
  updateDisplay();
}

// Keyboard support
document.addEventListener("keydown", function (e) {
  if (!isNaN(e.key) || e.key === ".") {
    appendNumber(e.key);
  }

  if (["+", "-", "*", "/"].includes(e.key)) {
    const map = {
      "+": "+",
      "-": "−",
      "*": "×",
      "/": "÷",
    };

    chooseOperator(map[e.key]);
  }

  if (e.key === "Enter") {
    calculate();
  }

  if (e.key === "Backspace") {
    backspace();
  }

  if (e.key === "Escape") {
    clearAll();
  }
});
