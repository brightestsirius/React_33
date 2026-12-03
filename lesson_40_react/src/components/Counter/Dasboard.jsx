import { useState } from "react";
import Counter from "./Counter";
import CounterStat from "./CounterStat";
import Color from "../Color/Color";

export default function Dashboard() {
  const [counter, setCounter] = useState(0);
  const [color, setColor] = useState();

  const handleDec = () => {
    setCounter((prevState) => prevState - 1);
  };

  const handleInc = () => {
    setCounter((prevState) => prevState + 1);
  };

  const handleTimeout = () => {
    setTimeout(() => {
      console.log(`timeout!`);
      setCounter((prevState) => prevState + 1);
    }, 3000);
  };

  return (
    <>
      <Counter
        counter={counter}
        handleDec={handleDec}
        handleInc={handleInc}
        handleTimeout={handleTimeout}
      />
      <hr></hr>
      <CounterStat counter={counter} color={color} />
      <hr></hr>
      <Color liftingColor={setColor} />
    </>
  );
}
