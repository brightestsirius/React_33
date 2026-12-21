import { useContext } from "react";

import { CounterContext } from "../contexts/CounterContext";
import { ColorContext } from "../contexts/ColorContext";

export default function Counter() {
  const { counter, incrementCounter } = useContext(CounterContext);
  const { color } = useContext(ColorContext);

  return (
    <div className="block" style={{ color }}>
      Counter: {counter} <button onClick={incrementCounter}>Increment</button>
    </div>
  );
}
