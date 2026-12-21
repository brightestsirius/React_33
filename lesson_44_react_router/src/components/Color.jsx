import { useContext } from "react";
import { CounterContext } from "../contexts/CounterContext";
import { ColorContext } from "../contexts/ColorContext";

export default function Color() {
  const { counter } = useContext(CounterContext);
  const { color, handleSetColor } = useContext(ColorContext);

  return (
    <div className="block">
      Counter value: {counter}{" "}
      <input
        type="color"
        defaultValue={color}
        onChange={(event) => handleSetColor(event.target.value)}
      />
    </div>
  );
}
