import { useState } from "react";
import List from "./components/List/List";
import Button from "./components/Button/Button";

export default function App() {
  const [animals, setAnimals] = useState([`cat`, `dog`, `lion`]);

  console.log(animals);

  const handleLogName = (item) => console.log(item);

  const handleAddItem = () => {
    const item = prompt(`Add animal`, `parrot`);
    setAnimals((prevState) => [...prevState, item]);
  };

  const handleRemoveItem = (index) => {
    setAnimals(animals.filter((item, id) => index !== id));
  };

  const timeoutAddItems = () => {
    setTimeout(() => {
      setAnimals((prevState) => [...prevState, `FIRST`]);
    }, 1000);

    setTimeout(() => {
      setAnimals((prevState) => [...prevState, `SECOND`]);
    }, 1000);

    setTimeout(() => {
      setAnimals((prevState) => [...prevState, `THIRD`]);
    }, 1000);
  };

  return (
    <>
      <Button text={`Add item`} onClick={handleAddItem} />{" "}
      <Button text={`Add items timeout`} onClick={timeoutAddItems} />
      <List
        list={animals}
        handleLogName={handleLogName}
        handleRemoveItem={handleRemoveItem}
      />
    </>
  );
}
