import React from "react";
import TodoItem from "../components/Todos/TodoItem";
import NavigateBtn from "../components/NavigateBtn";

export default function TodoRoute() {
  return (
    <>
      <h3>Todo Route</h3>
      <TodoItem />
      <NavigateBtn title={`Back to todos`} path={`/todos`} />
    </>
  );
}
