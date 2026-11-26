import React from "react";
import Button from "../Button/Button";

export default function ListItem({ item, handleGetInfo, handleGetName }) {
  return (
    <li>
      {item} <Button text={`Get info`} onClick={handleGetInfo} />{" "}
      <Button text={`Get name`} onClick={handleGetName} />
    </li>
  );
}
