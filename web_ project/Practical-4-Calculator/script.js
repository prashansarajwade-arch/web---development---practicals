const firstInput = document.getElementById("number1");
const secondInput = document.getElementById("number2");
const result = document.getElementById("result");

function calculate(operation) {
  if (firstInput.value.trim() === "" || secondInput.value.trim() === "") {
    result.textContent = "Please enter both numbers first.";
    return;
  }
  const first = Number(firstInput.value);
  const second = Number(secondInput.value);
  let answer;
  switch (operation) {
    case "add": answer = first + second; break;
    case "subtract": answer = first - second; break;
    case "multiply": answer = first * second; break;
    case "divide":
      if (second === 0) { result.textContent = "Cannot divide by zero."; return; }
      answer = first / second;
      break;
    default: result.textContent = "Please choose a valid operation."; return;
  }
  result.textContent = "Result: " + answer;
}
document.querySelectorAll("button[data-operation]").forEach(button => {
  button.addEventListener("click", () => calculate(button.dataset.operation));
});
