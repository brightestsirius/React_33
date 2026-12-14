import React from "react";
import {
  TODOS_FILTER_ALL,
  TODOS_FILTER_COMPLETED,
  TODOS_FILTER_NON_COMPLETED,
} from "../../constants/todos";

export default function Filter({ filter, changeFilter }) {
  return (
    <label>
      Filter:{" "}
      <select
        defaultValue={filter}
        onChange={(event) => changeFilter(event.target.value)}
      >
        <option value={TODOS_FILTER_ALL}>Всі</option>
        <option value={TODOS_FILTER_COMPLETED}>Completed</option>
        <option value={TODOS_FILTER_NON_COMPLETED}>Non-completed</option>
      </select>
    </label>
  );
}
