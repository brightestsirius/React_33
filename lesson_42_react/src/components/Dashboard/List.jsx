import React from "react";
import ListItem from "./ListItem";

export default function List({ list, handleChangeCompleted, handleRemove }) {
  return list.length ? (
    <ul>
      {list.map((item) => (
        <ListItem
          key={item.id}
          item={item}
          handleChangeCompleted={handleChangeCompleted}
          handleRemove={handleRemove}
        />
      ))}
    </ul>
  ) : null;
}
