(() => {
    "use strict";

    const previousOperandEl = document.getElementById("previous-operand");
    const currentOperandEl = document.getElementById("current-operand");
    const keysContainer = document.querySelector(".keys");

    let currentOperand = "0";
    let previousOperand = "";
    let operator = null;
    let justEvaluated = false;

    function formatNumber(value) {
        if (value === "") return "";
        const [intPart, decPart] = value.split(".");
        const intFormatted = Number(intPart).toLocaleString(undefined);
        return decPart !== undefined ? `${intFormatted}.${decPart}` : intFormatted;
    }

    function updateDisplay() {
        previousOperandEl.textContent = previousOperand ? `${formatNumber(previousOperand)} ${operator ?? ""}`.trim() : "";
        currentOperandEl.textContent = formatNumber(currentOperand);
    }

    function clearAll() {
        currentOperand = "0";
        previousOperand = "";
        operator = null;
        justEvaluated = false;
        updateDisplay();
    }

    function deleteOne() {
        if (justEvaluated) {
            clearAll();
            return;
        }
        if (currentOperand.length <= 1 || (currentOperand.length === 2 && currentOperand.startsWith("-"))) {
            currentOperand = "0";
        } else {
            currentOperand = currentOperand.slice(0, -1);
        }
        updateDisplay();
    }

    function appendNumber(digit) {
        if (justEvaluated) {
            currentOperand = "0";
            justEvaluated = false;
        }
        if (digit === ".") {
            if (currentOperand.includes(".")) return;
            currentOperand += ".";
        } else {
            if (currentOperand === "0") currentOperand = digit;
            else currentOperand += digit;
        }
        updateDisplay();
    }

    function chooseOperator(nextOperator) {
        if (operator && !justEvaluated) {
            evaluate();
        }
        previousOperand = currentOperand;
        currentOperand = "0";
        operator = nextOperator;
        justEvaluated = false;
        updateDisplay();
    }

    function compute(aStr, bStr, op) {
        const a = parseFloat(aStr);
        const b = parseFloat(bStr);
        if (Number.isNaN(a) || Number.isNaN(b)) return "0";
        switch (op) {
            case "+": return (a + b).toString();
            case "-": return (a - b).toString();
            case "*": return (a * b).toString();
            case "/": return b === 0 ? "Infinity" : (a / b).toString();
            default: return bStr;
        }
    }

    function evaluate() {
        if (!operator) return;
        const result = compute(previousOperand, currentOperand, operator);
        currentOperand = result;
        previousOperand = "";
        operator = null;
        justEvaluated = true;
        updateDisplay();
    }

    keysContainer.addEventListener("click", (event) => {
        const target = event.target.closest(".key");
        if (!target) return;

        const number = target.getAttribute("data-number");
        const action = target.getAttribute("data-action");
        const op = target.getAttribute("data-operator");

        if (number !== null) {
            appendNumber(number);
            return;
        }
        if (op) {
            chooseOperator(op);
            return;
        }
        if (action === "clear") {
            clearAll();
            return;
        }
        if (action === "delete") {
            deleteOne();
            return;
        }
        if (action === "equals") {
            evaluate();
        }
    });

    window.addEventListener("keydown", (e) => {
        const key = e.key;
        if ((key >= "0" && key <= "9") || key === ".") {
            appendNumber(key);
            return;
        }
        if (["+", "-", "*", "/"].includes(key)) {
            chooseOperator(key);
            return;
        }
        if (key === "Enter" || key === "=") {
            e.preventDefault();
            evaluate();
            return;
        }
        if (key === "Backspace") {
            deleteOne();
            return;
        }
        if (key.toLowerCase() === "c") {
            clearAll();
        }
    });

    updateDisplay();
})();

