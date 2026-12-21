import { useContext } from "react";
import { CounterContext } from "../contexts/CounterContext";

export default function CounterDecrement() {
  const { counter, decrementCounter } = useContext(CounterContext);
  return (
    <div>
      Counter Decrement: {counter}{" "}
      <button onClick={decrementCounter}>Decrement</button>
    </div>
  );
}
