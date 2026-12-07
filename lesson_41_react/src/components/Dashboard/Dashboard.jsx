import { useState, useEffect } from "react";
import { todos } from "../../mocked/todos";

const TODOS_FILTES_All = `TODOS_FILTES_All`;
const TODOS_FILTES_COMPLETED = `TODOS_FILTES_COMPLETED`;
const TODOS_FILTES_NON_COMPLETED = `TODOS_FILTES_NON_COMPLETED`;

export default function Dashboard() {
  const [list, setList] = useState(todos);
  const [sortedList, setSortedList] = useState([]);

  const [filter, setFilter] = useState(TODOS_FILTES_All);
  const [filteredList, setFilteredList] = useState([]);

  const [color, setColor] = useState(`#000`);

  // console.log(`🔄 Dashboard rerender`);

  useEffect(() => {
    console.log(`🟢 Dashboard mounted`);
  }, []);

  useEffect(() => {
    console.log(`🟡 list`, list);
    setSortedList([...list].sort((a, b) => a.completed - b.completed));
  }, [list]);

  useEffect(() => {
    switch (filter) {
      case TODOS_FILTES_COMPLETED:
        setFilteredList(sortedList.filter((item) => item.completed));
        break;
      case TODOS_FILTES_NON_COMPLETED:
        setFilteredList(sortedList.filter((item) => !item.completed));
        break;
      default:
        setFilteredList(sortedList);
    }
  }, [sortedList, filter]);

  const handleItemCompleted = (el) => {
    setList((prevState) =>
      prevState.map((item) => {
        if (item.id === el.id) return { ...item, completed: !item.completed };
        return item;
      }),
    );
  };

  return (
    <>
      <label>
        Completed color:{" "}
        <input
          type="color"
          defaultValue={color}
          onChange={(e) => setColor(e.target.value)}
        />
      </label>
      <hr></hr>
      <label>
        Filter:{" "}
        <select
          defaultValue={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value={TODOS_FILTES_All}>All</option>
          <option value={TODOS_FILTES_COMPLETED}>Completed</option>
          <option value={TODOS_FILTES_NON_COMPLETED}>Non completed</option>
        </select>
      </label>
      <hr></hr>
      {filteredList.length ? (
        <ul>
          {filteredList.map((item) => (
            <li key={item.id} style={{ color: item.completed && color }}>
              {item.title}{" "}
              <input
                type="checkbox"
                defaultChecked={item.completed}
                onChange={() => handleItemCompleted(item)}
              />
            </li>
          ))}
        </ul>
      ) : null}
    </>
  );
}
