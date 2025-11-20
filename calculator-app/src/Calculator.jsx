import React, { useState } from "react";

function Calculator() {
  const [input, setInput] = useState("");          
  const [previousValue, setPreviousValue] = useState(null); // previous number
  const [operator, setOperator] = useState(null);  // + - * /
  const [result, setResult] = useState(null);      // final result
  const [error, setError] = useState("");          // validation messages

  // Helper: validate that input is a number
  const parseInput = () => {
    if (input.trim() === "") {
      setError("Please enter a value.");
      return null;
    }
    const value = Number(input);
    if (Number.isNaN(value)) {
      setError("Please enter a valid number.");
      return null;
    }
    setError("");
    return value;
  };

  const handleNumberClick = (digit) => {
    setError("");
    // avoid leading zeros like 000
    if (input === "0" && digit === "0") return;
    if (input === "0" && digit !== ".") {
      setInput(digit);
    } else {
      setInput((prev) => prev + digit);
    }
  };

  const handleClear = () => {
    setInput("");
    setPreviousValue(null);
    setOperator(null);
    setResult(null);
    setError("");
  };

  const handleOperatorClick = (op) => {
    const value = parseInput();
    if (value === null) return;

    if (previousValue !== null && operator) {
      // If user presses another operator, calculate current first
      const newResult = calculate(previousValue, value, operator);
      if (newResult === null) return; // error already set
      setPreviousValue(newResult);
      setResult(newResult);
    } else {
      setPreviousValue(value);
    }

    setOperator(op);
    setInput("");
  };

  const calculate = (a, b, op) => {
    if (op === "/" && b === 0) {
      setError("Cannot divide by 0.");
      return null;
    }
    let res;
    switch (op) {
      case "+":
        res = a + b;
        break;
      case "-":
        res = a - b;
        break;
      case "*":
        res = a * b;
        break;
      case "/":
        res = a / b;
        break;
      default:
        setError("Unknown operator.");
        return null;
    }
    setError("");
    return res;
  };

  const handleEquals = () => {
    const value = parseInput();
    if (value === null) return;
    if (previousValue === null || !operator) {
      setError("Choose an operator (+, -, *, /) first.");
      return;
    }

    const newResult = calculate(previousValue, value, operator);
    if (newResult === null) return; // error already set

    setResult(newResult);
    setInput(String(newResult));
    setPreviousValue(null);
    setOperator(null);
  };

  const handleChange = (e) => {
    // Let user type manually, but we validate on actions
    setInput(e.target.value);
    setError("");
  };

  return (
    <div
      style={{
        background: "#ffffff",
        padding: "20px",
        borderRadius: "10px",
        width: "280px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <h2 style={{ textAlign: "center", marginBottom: "10px" }}>React Calculator</h2>

      {/* Display */}
      <input
        type="text"
        value={input}
        onChange={handleChange}
        placeholder="Enter number"
        style={{
          width: "100%",
          padding: "10px",
          fontSize: "18px",
          boxSizing: "border-box",
          marginBottom: "8px",
        }}
      />

      {/* Error message */}
      {error && (
        <div style={{ color: "red", fontSize: "12px", marginBottom: "8px" }}>
          {error}
        </div>
      )}

      {/* Previous expression display */}
      <div
        style={{
          height: "20px",
          fontSize: "12px",
          color: "#666",
          marginBottom: "10px",
        }}
      >
        {previousValue !== null && operator && (
          <span>
            {previousValue} {operator}
          </span>
        )}
      </div>

      {/* Buttons */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: "8px",
        }}
      >
        {/* Number buttons */}
        {[7, 8, 9].map((n) => (
          <button key={n} onClick={() => handleNumberClick(String(n))}>
            {n}
          </button>
        ))}
        <button onClick={() => handleOperatorClick("/")}>÷</button>

        {[4, 5, 6].map((n) => (
          <button key={n} onClick={() => handleNumberClick(String(n))}>
            {n}
          </button>
        ))}
        <button onClick={() => handleOperatorClick("*")}>×</button>

        {[1, 2, 3].map((n) => (
          <button key={n} onClick={() => handleNumberClick(String(n))}>
            {n}
          </button>
        ))}
        <button onClick={() => handleOperatorClick("-")}>−</button>

        <button onClick={() => handleNumberClick("0")}>0</button>
        <button onClick={() => handleNumberClick(".")}>.</button>
        <button onClick={handleEquals}>=</button>
        <button onClick={() => handleOperatorClick("+")}>+</button>
      </div>

      {/* Clear + result */}
      <div style={{ marginTop: "12px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <button onClick={handleClear} style={{ padding: "6px 10px" }}>
          Clear
        </button>
        <div style={{ fontSize: "14px" }}>
          Result:{" "}
          <strong>{result !== null ? result : "--"}</strong>
        </div>
      </div>

      {/* Simple styles for all buttons */}
      <style>
        {`
          button {
            padding: 10px;
            font-size: 16px;
            border-radius: 6px;
            border: 1px solid #ddd;
            cursor: pointer;
          }
          button:hover {
            background-color: #f0f0f0;
          }
        `}
      </style>
    </div>
  );
}

export default Calculator;
