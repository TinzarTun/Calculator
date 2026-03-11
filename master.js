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
      // here
    } else if (action === "equals") {
      // here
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
