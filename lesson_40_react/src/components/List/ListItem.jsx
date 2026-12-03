import React from "react";

export default function ListItem({ item, handleRemoveItem }) {
//   console.log(`🔄 ListItem rerender`);

  return (
    <li>
      {item.type}{" "}
      <button onClick={() => handleRemoveItem(item.id)}>Remove</button>
    </li>
  );
}
