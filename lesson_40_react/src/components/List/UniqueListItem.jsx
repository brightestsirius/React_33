import React from "react";

export default function UniqueListItem({ item, handleRemoveItem }) {
  console.log(`🔄 UniqueListItem render`);

  return (
    <li>
      {item.type}{" "}
      <button onClick={() => handleRemoveItem(item.id)}>Remove</button>
    </li>
  );
}
