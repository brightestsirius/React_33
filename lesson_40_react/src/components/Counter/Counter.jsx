import { useState } from "react";
import "./style.sass";
import CounterDashboard from "./CounterDashboard";
import CounterStats from "./CounterStats";

export default function Counter() {
  const [counter, setCounter] = useState(0);

  const handleDec = () => {
    setCounter((prevState) => prevState - 1);
  };

  const handleInc = () => {
    setCounter((prevState) => prevState + 1);
  };

  const handleSetTimeout = () => {
    setTimeout(() => {
      console.log(`after 3s`);
      setCounter((prevState) => prevState + 1);
    }, 3000);
  };

  return (
    <>
      <CounterDashboard
        counter={counter}
        handleDec={handleDec}
        handleInc={handleInc}
        handleSetTimeout={handleSetTimeout}
      />
      <hr></hr>
      <CounterStats counter={counter} />
    </>
  );
}
