import { useState, useEffect } from "react";
import UniqueListItem from "./UniqueListItem";

export default function UniqueList({ list: listProps = [] }) {
  const [list, setList] = useState(listProps);

  console.log(`🔄 UniqueList render`);

  const handleRemoveItem = (id) => {
    setList((prevState) =>
      prevState.filter((item) => {
        return item.id !== id;
      }),
    );
  };

  useEffect(() => {
    console.log(`🟢 UniqueList mounted`);
  }, []);

  return list.length ? (
    <ol>
      {list.map((item) => (
        <UniqueListItem
          key={item.id}
          item={item}
          handleRemoveItem={handleRemoveItem}
        />
      ))}
    </ol>
  ) : null;
}
