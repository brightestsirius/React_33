import React from "react";
import ListItem from "./ListItem";

export default function List({ list = [] }) {
  if (!list.length) return null;

  const handleGetInfo = (item, index) => {
    console.log(index, item);
  };

  const handleGetName = (item) => {
    console.log(item);
  };

  return (
    <ul>
      {list.map((item, index) => (
        <ListItem
          key={index}
          item={item}
          handleGetInfo={() => handleGetInfo(item, index)}
          handleGetName={() => handleGetName(item)}
        />
      ))}
    </ul>
  );
}
