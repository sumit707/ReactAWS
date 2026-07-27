import React, { useState } from "react";

export default function App() {
  const [count, setCount] = useState(0);
  return (
    <div className="app">
      <h1>Sample React App</h1>
      <p>Vite + React starter</p>
      <div className="counter">
        <button onClick={() => setCount((c) => c - 1)}>-</button>
        <span>{count}</span>
        <button onClick={() => setCount((c) => c + 1)}>+</button>
      </div>
    </div>
  );
}
