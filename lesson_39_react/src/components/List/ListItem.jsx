import React from "react";
import Button from "../Button/Button";

export default function ListItem({ item, index, handleChange, handleDelete }) {
  return (
    <li>
      {item}{" "}
      <Button
        text={`Change`}
        handleClick={() => handleChange(item, index)}
        className={`btn--change`}
      />{" "}
      <Button
        text={`Delete`}
        handleClick={() => handleDelete(item)}
        className={`btn--delete`}
      />
    </li>
  );
}
