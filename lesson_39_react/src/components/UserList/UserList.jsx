import React from "react";

export default function UserList({ list }) {
  return (
    <ul>
      {list.map((user) => (
        <li key={user.id} style={{ color: user.color }}>
          {user.name}
        </li>
      ))}
    </ul>
  );
}
