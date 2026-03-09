let currentInput = "";   // 目前輸入的數字
let previousInput = "";  // 前一個數字
let operator = null;     // 儲存運算子 (+, -, *, /)

// 處理數字點擊
function appendNumber(num) {
    if (num === '.' && currentInput.includes('.')) return; // 防止重複點個案
    currentInput += num;
    updateDisplay();
}

// 處理運算子點擊
function setOperator(op) {
    if (currentInput === "") return;
    if (previousInput !== "") {
        calculateResult(); // 如果已經有前一個數，先算完
    }
    operator = op;
    previousInput = currentInput;
    currentInput = "";
}

// 執行運算
function calculateResult() {
    let result;
    const prev = parseFloat(previousInput);
    const current = parseFloat(currentInput);
    
    if (isNaN(prev) || isNaN(current)) return;

    switch (operator) {
        case '+': result = prev + current; break;
        case '-': result = prev - current; break;
        case '*': result = prev * current; break;
        case '/': 
            result = current === 0 ? "Error" : prev / current; 
            break;
        default: return;
    }
    currentInput = result.toString();
    operator = null;
    previousInput = "";
    updateDisplay();
}

function updateDisplay() {
    document.getElementById('display').value = currentInput || "0";
}