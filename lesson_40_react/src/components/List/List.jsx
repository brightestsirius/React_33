import { useState, useEffect } from "react";
import ListItem from "./ListItem";

export default function List({ list: listProps = [] }) {
  const [list, setList] = useState(listProps);
  const [color, setColor] = useState(`#000`);

  console.log(`🔄 List rerender`);

  useEffect(() => {
    console.log(`🟢 List mounted`);

    return () => {
      console.log(`🔴 List unmounted`);
    };
  }, []);

  useEffect(() => {
    console.log(`🟡 List updated list`, list);

    return () => {
        console.log(`🟡🔴 Prev list`, list);
    }
  }, [list]);

  useEffect(() => {
    console.log(`🟡 List updated color`, color);

    return () => {
        console.log(`🟡🔴 Prev color`, color);
    }
  }, [color]);

  const handleRemoveItem = (id) => {
    setList((prevState) =>
      prevState.filter((item) => {
        return item.id !== id;
      }),
    );
  };

  return list.length ? (
    <>
      <label>
        Set color:{" "}
        <input
          type="color"
          defaultValue={color}
          onChange={(e) => setColor(e.target.value)}
        />
      </label>
      <ul style={{ color }}>
        {list.map((item) => (
          <ListItem
            key={item.id}
            item={item}
            handleRemoveItem={handleRemoveItem}
          />
        ))}
      </ul>
    </>
  ) : null;
}
