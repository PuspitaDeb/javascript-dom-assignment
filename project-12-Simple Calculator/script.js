function calculate(operation) {
  const num1 = Number(document.getElementById("num1").value);
  const num2 = Number(document.getElementById("num2").value);
  let result;

  switch (operation) {
    case "add":
      result = num1 + num2;
      break;
    case "subtract":
      result = num1 - num2;
      break;
    case "multiply":
      result = num1 * num2;
      break;
    case "divide":
      result = num2 === 0 ? "Cannot divide by zero" : num1 / num2;
      break;
  }

  document.getElementById("result").textContent = `Result: ${result}`;
}