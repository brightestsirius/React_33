import {useState} from "react";
import InputColor from "../InputColor/InputColor";

export default function CounterDashboard({
  counter,
  handleInc,
  handleDec,
  handleSetTimeout,
}) {
  const [counterColor, setCounterColor] = useState();

  return (
    <div className="counter">
      <button onClick={handleDec}>-</button>
      <span style={{color: counterColor}}>{counter}</span>
      <button onClick={handleInc}>+</button>

      <InputColor liftingColor={setCounterColor} />

      <button onClick={handleSetTimeout}>Set timeout</button>
    </div>
  );
}
