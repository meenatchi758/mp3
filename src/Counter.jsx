import React, { useState } from "react";
import "./App.css";

const Counter = () => {
  const [count, setCount] = useState(0);

  // Event handler
  const handleClick = () => {
    setCount(count + 1);
  };

  return (
    <div className="counter-card">
      <h2>Counter Value: <span className="count">{count}</span></h2>
      <button className="btn" onClick={handleClick}>
        ➕ Click Me
      </button>
    </div>
  );
};

export default Counter;
