import React from "react";
import { useSearchParams } from "react-router";
import {
  TODOS_SORT_NONE,
  TODOS_SORT_ASC,
  TODOS_SORT_DESC,
} from "../../constants/todos";

export default function TodosSort() {
  const [searchParams, setSearchParams] = useSearchParams();
  const sort = searchParams.get(`sort`);

  const handleSort = (event) => {
    switch (event.target.value) {
      case TODOS_SORT_ASC:
      case TODOS_SORT_DESC:
        setSearchParams({ sort: event.target.value });
        break;
      case TODOS_SORT_NONE:
        searchParams.delete(`sort`);
        setSearchParams(searchParams);
    }
  };

  return (
    <label>
      Sort todos:{" "}
      <select onChange={handleSort} defaultValue={sort}>
        <option value={TODOS_SORT_NONE}>No sorted</option>
        <option value={TODOS_SORT_ASC}>ASC</option>
        <option value={TODOS_SORT_DESC}>DESC</option>
      </select>
    </label>
  );
}
