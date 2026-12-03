import { useState } from "react";
import List from "./components/List/List";
import { animals } from "./mocked/list";

export default function App() {
  const [list, setList] = useState(animals);
  const [showList, setShowList] = useState(true);

  console.log(`🔄 App rerender`, list);

  const handleRemoveItem = () => {
    setList((prevState) => prevState.slice(0, -1));
  };

  return (
    <>
      {list.length ? (
        <>
          <button onClick={handleRemoveItem}>Remove last animal</button>
          <ul>
            {list.map((item) => (
              <li key={item.id}>{item.type}</li>
            ))}
          </ul>
          <hr></hr>
        </>
      ) : null}

      <button onClick={() => setShowList((prevState) => !prevState)}>
        {showList ? `Remove List` : `Render List`}
      </button>
      <br></br>
      <br></br>
      {showList && <List list={list} />}
    </>
  );
}
