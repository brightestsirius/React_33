import React from "react";
import "./style.sass";
import ListItem from "./ListItem";

export default function List({
  list = [],
  color,
  sale = false,
  handleChange,
  handleDelete,
}) {
  // if (!Array.isArray(list) || !list.length) return null;
  // if (!list.length) return null;

  return list.length ? (
    <ul
      className={`list list--underline ${sale && `list__sale`}`}
      style={{ color }}
    >
      {list.map((item, index) => (
        <ListItem
          key={index}
          item={item}
          index={index}
          handleChange={handleChange}
          handleDelete={handleDelete}
        />
      ))}
    </ul>
  ) : null;
}
