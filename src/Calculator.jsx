import React, { useState } from "react";

function Calculator({ openModal }) {
  const [input, setInput] = useState("");

  const handleClick = (value) => {
    setInput((prev) => prev + value);
  };

  const clear = () => {
    setInput("");
  };

  const calculate = () => {
    try {
      const result = eval(input);
      openModal(result);
    } catch {
      alert("Xatolik!");
    }
  };

  const buttons = [
    "7","8","9","/",
    "4","5","6","*",
    "1","2","3","-",
    "0",".","+"
  ];

  return (
    <div className="calculator">
      <input type="text" value={input} readOnly />

      <div className="buttons">
        {buttons.map((btn) => (
          <button key={btn} onClick={() => handleClick(btn)}>
            {btn}
          </button>
        ))}

        <button className="clear" onClick={clear}>C</button>
        <button className="equal" onClick={calculate}>=</button>
      </div>
    </div>
  );
}

export default Calculator;