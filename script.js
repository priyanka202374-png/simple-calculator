const firstInput = document.getElementById("firstNumber");
const secondInput = document.getElementById("secondNumber");
const resultElement = document.getElementById("result");

document.querySelectorAll("button[data-operation]").forEach((button) => {
  button.addEventListener("click", () => {
    const first = Number(firstInput.value);
    const second = Number(secondInput.value);

    if (firstInput.value === "" || secondInput.value === "") {
      resultElement.textContent = "Dono numbers enter karein";
      return;
    }

    let answer;

    switch (button.dataset.operation) {
      case "add":
        answer = first + second;
        break;
      case "subtract":
        answer = first - second;
        break;
      case "multiply":
        answer = first * second;
        break;
      case "divide":
        if (second === 0) {
          resultElement.textContent = "0 se divide nahi kar sakte";
          return;
        }
        answer = first / second;
        break;
    }

    resultElement.textContent = Number.isInteger(answer)
      ? answer
      : Number(answer.toFixed(6));
  });
});