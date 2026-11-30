import React from "react";
import List from "./components/List/List";
import UserList from "./components/UserList/UserList";

export default function App() {
  const animals = [`cat`, `dog`, `lion`, `tiger`];
  const users = [`Taras`, `Hanna`, `Olena`, `Viktor`];

  const usersColors = [
    {
      id: 1,
      name: `Taras`,
      color: `red`,
    },
    {
      id: 2,
      name: `Hanna`,
      color: `orange`,
    },
    {
      id: 3,
      name: `Oleh`,
      color: `blue`,
    },
  ];

  return (
    <>
      <List list={animals} color={`crimson`} />
      <List list={users} color={`green`} />

      <UserList list={usersColors} />
    </>
  );
}
