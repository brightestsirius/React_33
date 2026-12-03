import { useState, useEffect } from "react";
import { animals } from "../../mocked/list";
import UniqueList from "./UniqueList";

export default function List() {
  const [list, setList] = useState(animals);
  const [color, setColor] = useState();

  console.log(`🔄 List render`);

  const handleRemoveLastItem = () => {
    setList((prevState) => prevState.slice(0, -1));
  };

  useEffect(()=>{
    console.log(`🟢 List mounted`);
  }, []);

  return (
    <>
      {list.length ? (
        <>
          <button onClick={handleRemoveLastItem}>Remove last item</button>
          <br></br><br></br>
          <input type="color" defaultValue={color} onChange={event => setColor(event.target.value)} />
          <br></br>
          <ul>
            {list.map((item) => (
              <li key={item.id}>{item.type}</li>
            ))}
          </ul>
        </>
      ) : null}

      <hr></hr>

      <UniqueList list={list} />
    </>
  );
}
