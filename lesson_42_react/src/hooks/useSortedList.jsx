import { useState, useEffect } from "react";

export default function useSortedList(list) {
  const [sortedList, setSortedList] = useState([]);

  useEffect(() => {
    setSortedList(list.sort((a, b) => a.completed - b.completed));
  }, [list]);

  return { sortedList };
}
