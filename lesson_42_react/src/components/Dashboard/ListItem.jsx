import React from "react";

export default function ListItem({
  item,
  handleChangeCompleted,
  handleRemove,
}) {
  return (
    <li>
      {item.title}{" "}
      <input
        type="checkbox"
        defaultChecked={item.completed}
        onChange={() => handleChangeCompleted(item)}
      />
      <button onClick={() => handleRemove(item.id)}>Delete</button>
    </li>
  );
}
