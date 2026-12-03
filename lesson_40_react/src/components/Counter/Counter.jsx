import React from "react";
import "./style.sass";

export default function Counter({
  counter,
  handleDec,
  handleInc,
  handleTimeout,
}) {
  return (
    <div className="counter">
      <button onClick={handleDec}>-</button>
      <span>{counter}</span>
      <button onClick={handleInc}>+</button>
      <button onClick={handleTimeout}>setTimeout</button>
    </div>
  );
}