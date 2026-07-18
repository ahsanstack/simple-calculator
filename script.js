const display = document.getElementById("display");

function appendValue(value) {
  display.value += value;
}

function clearDisplay() {
  display.value = "";
}

function deleteLast() {
  display.value = display.value.slice(0, -1);
}

function calculate() {
  const expression = display.value;

  if (expression === "") {
    return;
  }

  const operators = ["+", "-", "*", "/", "%"];

  let operator = "";
  let index = -1;

  for (let i = 1; i < expression.length; i++) {
    if (operators.includes(expression[i])) {
      operator = expression[i];
      index = i;
      break;
    }
  }
}
