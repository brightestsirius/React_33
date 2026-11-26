import React from "react";
import Button from "../Button/Button";

export default function ListItem({
  item,
  index,
  handleLogName,
  handleRemoveItem,
}) {
  return (
    <li>
      {item} <Button text={`Log name`} onClick={() => handleLogName(item)} />{" "}
      <Button text={`Remove`} onClick={() => handleRemoveItem(index)} />
    </li>
  );
}
