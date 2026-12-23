const num1 = document.getElementById("num1");
const num2 = document.getElementById("num2");
const result = document.getElementById("result");

function add(a, b) { return a + b; }
function subtract(a, b) { return a - b; }
function multiply(a, b) { return a * b; }
function divide(a, b) { return a / b; }

function showResult(message, isError) {
  result.textContent = message;
  result.classList.toggle("error", isError);
}

function calculate(operation) {
  if (num1.value === "" || num2.value === "") {
    showResult("Please enter both numbers", true);
  } else if (operation === divide && Number(num2.value) === 0) {
    showResult("Cannot divide by zero", true);
  } else {
    const answer = operation(Number(num1.value), Number(num2.value));
    // Round off long decimals such as 0.1 + 0.2
    showResult("= " + Number(answer.toPrecision(12)), false);
  }
}

document.getElementById("add").addEventListener("click", () => calculate(add));
document.getElementById("sub").addEventListener("click", () => calculate(subtract));
document.getElementById("mul").addEventListener("click", () => calculate(multiply));
document.getElementById("div").addEventListener("click", () => calculate(divide));

document.getElementById("clear").addEventListener("click", () => {
  num1.value = "";
  num2.value = "";
  showResult("Result will appear here", false);
});
