import React from "react";
import TodosList from "../components/Todos/TodosList";
import TodosSort from "../components/Todos/TodosSort";

export default function TodosRoute() {
  return (
    <>
      <h3>Todos Route</h3>
      <TodosSort />
      <TodosList />
    </>
  );
}
