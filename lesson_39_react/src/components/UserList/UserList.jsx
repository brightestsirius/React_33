import React from "react";
import "./style.sass";

export default function UserList({ list }) {
  return (
    <ul className="list">
      {list.map((user) => (
        <li key={user.id} style={{ color: user.color }}>
          {user.name}
        </li>
      ))}
    </ul>
  );
}
