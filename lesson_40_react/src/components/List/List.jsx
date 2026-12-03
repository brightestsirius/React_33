import { useState, useEffect } from "react";
import ListItem from "./ListItem";

export default function List({ list: listProps = [] }) {
  const [list, setList] = useState(listProps);
  const [color, setColor] = useState(`#000`);

  useEffect(() => {
    console.log(`🟢 List mounted`);

    return () => {
      console.log(`🔴 List unmounted`);
    };
  }, []);

  useEffect(() => {
    console.log(`🟡 List list updated`, list);
  }, [list]);

  useEffect(() => {
    console.log(`🟡 List color updated`, color);
  }, [color]);

  console.log(`🔄 List rerender`, list);

  const handleRemove = (id) => {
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
          onChange={(event) => setColor(event.target.value)}
        />
      </label>

      <ul>
        {list.map((item) => (
          <ListItem key={item.id} item={item} handleRemove={handleRemove} />
        ))}
      </ul>
    </>
  ) : null;
}
