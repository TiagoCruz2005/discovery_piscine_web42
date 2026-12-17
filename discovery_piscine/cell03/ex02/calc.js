
const form = document.getElementById("calculator-form");
const leftInput = document.getElementById("left");
const rightInput = document.getElementById("right");
const operatorSelect = document.getElementById("operator");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const leftValue = leftInput.value.trim();
    const rightValue = rightInput.value.trim();
    const operator = operatorSelect.value;

    // Check that both inputs contain positive integers or zero.
    if (
        !/^\d+$/.test(leftValue) ||
        !/^\d+$/.test(rightValue)
    ) {
        alert("Error :(");
        return;
    }

    const left = Number(leftValue);
    const right = Number(rightValue);

    // Check for division or modulo by zero.
    if ((operator === "/" || operator === "%") && right === 0) {
        alert("It's over 9000!");
        return;
    }

    let result;

    switch (operator) {
        case "+":
            result = left + right;
            break;

        case "-":
            result = left - right;
            break;

        case "*":
            result = left * right;
            break;

        case "/":
            result = left / right;
            break;

        case "%":
            result = left % right;
            break;
    }

    alert(result);
    console.log(result);
});

// Display a reminder every 30 seconds.
setInterval(function () {
    alert("Please, use me...");
}, 30000);
