import React from "react";
import { useLoaderData } from "react-router";

export default function TodoItem() {
  const todo = useLoaderData();

  return (
    <ul>
      <li>Title: {todo.title}</li>
      <li>Completed: {String(todo.completed)}</li>
    </ul>
  );
}
