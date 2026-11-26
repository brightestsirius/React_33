import React from "react";
import ListItem from "./ListItem";

export default function List({ list = [], handleLogName, handleRemoveItem }) {
  if (!list.length) return null;

  return (
    <ul>
      {list.map((item, index) => (
        <ListItem
          key={index}
          item={item}
          index={index}
          handleLogName={handleLogName}
          handleRemoveItem={handleRemoveItem}
        />
      ))}
    </ul>
  );
}
