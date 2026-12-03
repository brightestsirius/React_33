import { useState } from "react";
import { animals } from "../../mocked/list";
import List from "./List";

export default function Dashboard() {
  const [list, setList] = useState(animals);
  const [showList, setShowList] = useState(true);

  console.log(`🔄 Dashboard rerender`);

  const handleRemoveLastItem = () => {
    setList((prevState) => prevState.slice(0, -1));
  };

  return (
    <div>
      {list.length ? (
        <>
          <button onClick={handleRemoveLastItem}>Remove last item</button>
          <ul>
            {list.map((item) => (
              <li key={item.id}>{item.type}</li>
            ))}
          </ul>
        </>
      ) : null}
      <hr></hr>
      <button onClick={() => setShowList((prevState) => !prevState)}>
        {showList ? `Remove` : `Render`} List component
      </button>
      <br></br>
      <br></br>
      {showList && <List list={list} />}
    </div>
  );
}
