const options = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, "+", "-", "*", "/", "="];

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
  return a / b;
}

function operate(a, b, op) {
  if (op === "+") {
    add(a, b);
  } else if (op === "-") {
    subtract(a, b);
  } else if (op === "*") {
    multiply(a, b);
  } else {
    divide(a, b);
  }
}

function UI() {
  const BtnCont = document.getElementById("btn-cont");

  for (let i = 0; i < options.length; i++) {
    const newBtn = document.createElement("button");
    newBtn.classList.add(`btn-${options[i]}`);
    newBtn.textContent = options[i];
    BtnCont.appendChild(newBtn);
  }
}

function main() {
  UI();

  const inpScreen = document.getElementById("screen");
  const btn0 = document.getElementsByClassName(".btn-0");

  btn0.addEventLis;
}

main();
