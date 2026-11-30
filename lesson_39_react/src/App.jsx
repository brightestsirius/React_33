import { useState } from "react";
import List from "./components/List/List";

// smart, dumb
// hook

export default function App() {
  const [animals, setAnimals] = useState([`cat`, `dog`, `lion`, `tiger`]);
  const [count, setCount] = useState(animals.length);

  const handleChange = (item, index) => {
    const newValue = prompt(`Enter new value`, item);

    setAnimals(
      animals.map((item, id) => {
        return id === index ? newValue : item;
      }),
    );
  };

  const handleDelete = (item) => {
    console.log(`delete ${item}`);
  };

  return (
    <>
      <p>Count of animals: {count}</p>
      <List
        list={animals}
        color={`crimson`}
        sale={true}
        handleChange={handleChange}
        handleDelete={handleDelete}
      />
    </>
  );
}
