import React, { useState, useEffect } from "react";
import "./count.css";
const Counter = () => {
  const [count, setCount] = useState(0);
  useEffect(() => {
    console.log("Counter updated:", count);
  }, [count]);

  return (
    <div className="parent-container">
      <h1>Counter</h1>
      <p>Counter :{count}</p>
      <div>
        <button onClick={(e) => setCount(count + 1)}>Increment</button>
        <button onClick={(e) => setCount(count - 1)}>Decrement</button>
        <button onClick={(e) => setCount(0)}>Reset</button>
      </div>
    </div>
  );
};

export default Counter;
