import React from "react";
import "./style.sass";

export default function Button({ text, handleClick, className }) {
  return (
    <button className={`btn ${className}`} onClick={handleClick}>
      {text}
    </button>
  );
}
