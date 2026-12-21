import { useState } from "react";
import Counter from "../components/Counter";
import Color from "../components/Color";
import CounterDecrement from "../components/CounterDecrement";

import { CounterColorContext } from "../contexts/CounterColorContext";
import { ColorContext } from "../contexts/ColorContext";
import { CounterContext } from "../contexts/CounterContext";

export default function HomeRoute() {
  const [counter, setCounter] = useState(10);
  const [color, setColor] = useState(`#025680`);

  const incrementCounter = () => setCounter((prevState) => prevState + 1);
  const decrementCounter = () => setCounter((prevState) => prevState - 1);
  const handleSetColor = (value) => setColor(value);

  return (
    <>
      <h3>Home Route</h3>
      <ColorContext.Provider value={{ color, handleSetColor }}>
        <CounterContext.Provider value={{ counter, incrementCounter }}>
          <Counter />
          <Color />
        </CounterContext.Provider>
      </ColorContext.Provider>

      <hr />

      <CounterContext.Provider value={{ counter, decrementCounter }}>
        <CounterDecrement />
      </CounterContext.Provider>
    </>
  );
}
