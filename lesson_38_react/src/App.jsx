import React from "react";
import List from "./components/List/List";

export default function App() {
  const animals = [`cat`, `dog`, `lion`, `tiger`];

  return (
    <>
      <List list={animals} />
    </>
  );
}
