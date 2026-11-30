import React from "react";
import "./style.sass";

export default function List({ list, color }) {
  return (
    <ul className="list" style={{ color }}>
      {list.map((item, index) => (
        <li key={index}>
          {item} <button>Read</button>
        </li>
      ))}
    </ul>
  );
}
