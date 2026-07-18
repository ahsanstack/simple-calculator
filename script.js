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
  if (index === -1) {
    return;
  }

  let first = Number(expression.slice(0, index));
  let second = Number(expression.slice(index + 1));

  let result;

  switch (operator) {
    case "+":
      result = first + second;
      break;

    case "-":
      result = first - second;
      break;

    case "*":
      result = first * second;
      break;

    case "/":
      if (second === 0) {
        display.value = "Cannot divide by zero";
        return;
      }

      result = first / second;
      break;

    case "%":
      result = first % second;
      break;

    default:
      result = "Error";
  }

  display.value = result;
  const themeBtn = document.getElementById("themeBtn");

  if (localStorage.getItem("theme") === "light") {
    document.body.classList.add("light");
    themeBtn.innerHTML = "🌞";
  }

  themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("light");

    if (document.body.classList.contains("light")) {
      localStorage.setItem("theme", "light");
      themeBtn.innerHTML = "🌞";
    } else {
      localStorage.setItem("theme", "dark");
      themeBtn.innerHTML = "🌙";
    }
  });
}
