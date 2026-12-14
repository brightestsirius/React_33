import { useState, useEffect } from "react";
import {
  TODOS_FILTER_ALL,
  TODOS_FILTER_COMPLETED,
  TODOS_FILTER_NON_COMPLETED,
} from "../constants/todos";

export default function useFilteredList(list) {
  const [filter, setFilter] = useState(TODOS_FILTER_ALL);
  const [filteredList, setFilteredList] = useState([]);

  useEffect(() => {
    setFilteredList(
      list.filter((item) => {
        switch (filter) {
          case TODOS_FILTER_COMPLETED:
            return item.completed;
          case TODOS_FILTER_NON_COMPLETED:
            return !item.completed;
          case TODOS_FILTER_ALL:
          default:
            return item;
        }
      }),
    );
  }, [filter, list]);

  const changeFilter = value => setFilter(value);

  return { filter, filteredList, changeFilter };
}
