const display1Element = document.body.querySelector(".display-1");
const display2Element = document.body.querySelector(".display-2");
const tempResultElement = document.body.querySelector(".temp-result");
const numbersElement = document.body.querySelectorAll(".number");
const operationsElement = document.body.querySelectorAll(".operation");
const equalElement = document.body.querySelector(".equal");
const clearAllElement = document.body.querySelector(".all-clear");
const clearLastElement = document.body.querySelector(".last-entity-clear");
let display1Number = "";
let display2Number = "";
let result = null;
let lastOperation = "";
let haveDot = false;

numbersElement.forEach((number) => {
  number.addEventListener("click", (e) => {
    if (e.target.innerText === "." && !haveDot) {
      haveDot = true;
    } else if (e.target.innerText === "." && haveDot) {
      // Check whether the number contains two decimals
      return;
    }
    display2Number += e.target.innerText;
    display2Element.innerText = display2Number;
  });
});

operationsElement.forEach((operation) => {
  operation.addEventListener("click", (e) => {
    if (!display2Number) {
      return;
    }
    haveDot = false;
    const operationName = e.target.innerText;
    if (display1Number && display2Number && lastOperation) {
      mathOperation();
    } else {
      result = parseFloat(display2Number);
    }
    clearVariables(operationName);
    lastOperation = operationName;
  });
});

function clearVariables(name = "") {
  display1Number += display2Number + " " + name + " ";
  display1Element.innerText = display1Number;
  display2Element.innerText = "";
  display2Number = "";
  tempResultElement.innerText = result;
}

function mathOperation() {
  let number1 = parseFloat(display2Number);
  let number2 = parseFloat(result);
  switch (lastOperation) {
    case "x":
      result = number2 * number1;
      break;
    case "+":
      result = number2 + number1;
      break;
    case "-":
      result = number2 - number1;
      break;
    case "/":
      result = number2 / number1;
      break;
    case "%":
      result = number2 % number1;
      break;
    default:
  }
}

equalElement.addEventListener("click", () => {
  if (!display2Number || !display1Number) {
    return;
  }
  haveDot = false;
  mathOperation();
  clearVariables();
  display2Element.innerText = result;
  tempResultElement.innerText = "";
  display2Number = result;
  display1Number = "";
});

clearAllElement.addEventListener("click", () => {
  display1Number = "";
  display2Number = "";
  display1Element.innerText = "";
  display2Element.innerText = "";
  result = "";
  tempResultElement.innerText = "";
});

clearLastElement.addEventListener("click", () => {
  display2Element.innerText = "";
  display2Number = "";
});

window.addEventListener("keydown", (e) => {
  switch (e.key) {
    case "0":
    case "1":
    case "2":
    case "3":
    case "4":
    case "5":
    case "6":
    case "7":
    case "8":
    case "9":
    case ".":
      clickButtonElement(e.key);
      break;
    case "+":
    case "-":
    case "/":
    case "%":
      clickOperation(e.key);
      break;
    case "x":
      clickOperation(e.key);
      break;
    case "Enter":
    case "=":
      clickEqual();
  }
});

function clickButtonElement(key) {
  numbersElement.forEach((button) => {
    if (button.innerText === key) {
      button.click();
    }
  });
}

function clickOperation(key) {
  operationsElement.forEach((operation) => {
    if (operation.innerText === key) {
      operation.click();
    }
  });
}

function clickEqual() {
  equalElement.click();
}
