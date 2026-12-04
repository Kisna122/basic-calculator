// Create animated background particles
function createParticles() {
  const particlesContainer = document.querySelector(".particles");
  for (let i = 0; i < 50; i++) {
    const particle = document.createElement("div");
    particle.className = "particle";
    particle.style.left = Math.random() * 100 + "%";
    particle.style.animationDelay = Math.random() * 6 + "s";
    particle.style.animationDuration = Math.random() * 3 + 3 + "s";
    particlesContainer.appendChild(particle);
  }
}

class Calculator {
  constructor(previousOperandElement, currentOperandElement) {
    this.previousOperandElement = previousOperandElement;
    this.currentOperandElement = currentOperandElement;
    this.clear();
  }
  clear() {
    this.currentOperand = "";
    this.previousOperand = "";
    this.operation = undefined;
    this.finished = false;
    this.currentOperandElement.classList.remove("error");
    this.updateDisplay();
  }
  delete() {
    if (this.currentOperand === "Error") return this.clear();
    if (this.currentOperand.includes("e")) this.currentOperand = "";
    else this.currentOperand = this.currentOperand.slice(0, -1);
    if (this.currentOperand === "-") this.currentOperand = "";
    this.finished = false;
    this.updateDisplay();
  }
  appendNumber(number) {
    if (this.currentOperand === "Error" || this.finished) this.clear();
    if (number === ".") {
      if (this.currentOperand.includes(".")) return;
      if (!this.currentOperand) this.currentOperand = "0";
    }
    if (this.currentOperand === "0" && number !== ".") this.currentOperand = "";
    this.currentOperand += number;
    this.updateDisplay();
    this.animateButton();
  }
  chooseOperation(operation) {
    if (this.currentOperand === "Error") return;
    if (this.currentOperand === "") {
      if (this.previousOperand !== "") this.operation = operation;
      this.updateDisplay();
      return;
    }
    if (this.previousOperand !== "" && !this.compute()) return;
    this.operation = operation;
    this.previousOperand = this.currentOperand;
    this.currentOperand = "";
    this.finished = false;
    this.updateDisplay();
    this.animateButton();
  }
  compute() {
    if (this.currentOperand === "" || this.previousOperand === "" || !this.operation) return false;
    const prev = Number(this.previousOperand);
    const current = Number(this.currentOperand);
    let computation;
    switch (this.operation) {
      case "+": computation = prev + current; break;
      case "-": computation = prev - current; break;
      case "×": computation = prev * current; break;
      case "÷": computation = prev / current; break;
      default: return false;
    }
    if (!Number.isFinite(computation)) {
      this.showError();
      return false;
    }
    this.currentOperand = String(Number(computation.toPrecision(12)));
    this.operation = undefined;
    this.previousOperand = "";
    this.finished = true;
    this.updateDisplay();
    this.animateResult();
    return true;
  }
  showError() {
    this.currentOperand = "Error";
    this.previousOperand = "";
    this.operation = undefined;
    this.finished = false;
    this.currentOperandElement.classList.add("error");
    this.updateDisplay();
  }
  getDisplayNumber(number) {
    if (number === "Error" || number.includes("e")) return number;
    const [integer, decimal] = number.split(".");
    const formatted = integer.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    return decimal === undefined ? formatted : formatted + "." + decimal;
  }
  updateDisplay() {
    this.currentOperandElement.innerText = this.currentOperand === "" ? "0" : this.getDisplayNumber(this.currentOperand);
    this.previousOperandElement.innerText = this.operation == null ? "" : this.getDisplayNumber(this.previousOperand) + " " + this.operation;
  }
  animateButton() {
    const display = document.querySelector(".display");
    display.style.transform = "scale(1.01)";
    setTimeout(() => { display.style.transform = "scale(1)"; }, 100);
  }
  animateResult() {
    this.currentOperandElement.style.transform = "scale(1.1)";
    this.currentOperandElement.style.color = "#00d2d3";
    setTimeout(() => {
      this.currentOperandElement.style.transform = "scale(1)";
      this.currentOperandElement.style.color = "white";
    }, 300);
  }
}

// Initialize calculator
const previousOperandElement = document.getElementById("previousOperand");
const currentOperandElement = document.getElementById("currentOperand");
const calculator = new Calculator(previousOperandElement, currentOperandElement);

// Keyboard support
document.addEventListener("keydown", function (event) {
  if (event.ctrlKey || event.metaKey || event.altKey) return;
  const key = event.key;
  if (/^[0-9.]$/.test(key)) calculator.appendNumber(key);
  else if (key === "+" || key === "-") calculator.chooseOperation(key);
  else if (key === "*") calculator.chooseOperation("×");
  else if (key === "/") calculator.chooseOperation("÷");
  else if (key === "Enter" || key === "=") calculator.compute();
  else if (key === "Escape") calculator.clear();
  else if (key === "Backspace") calculator.delete();
  else return;
  event.preventDefault();
});

createParticles();

document.querySelectorAll(".btn").forEach((button) => {
  button.addEventListener("click", function () {
    this.style.transform = "translateY(-1px) scale(0.98)";
    setTimeout(() => { this.style.transform = ""; }, 150);
  });
});
