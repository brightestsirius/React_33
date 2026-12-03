import React from "react";

export default function ListItem({ item, handleRemove }) {
  return (
    <li>
      {item.type} <button onClick={() => handleRemove(item.id)}>Remove</button>
    </li>
  );
}
