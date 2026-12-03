import { useState, useEffect } from "react";
import "./style.sass";
const API = `https://6af1f8e942c6561ced38dcd0.mockapi.io/todos`;

export default function Todos() {
  const [todos, setTodos] = useState([]);
  const [isPending, setIsPending] = useState(false);
  const [isError, setIsError] = useState();

  const [sortedTodos, setSortedTodos] = useState([]);

  const fetchTodos = async () => {
    try {
      setIsPending(true);
      const request = await fetch(API);
      if (!request.ok) throw new Error(request.statusText);

      const response = await request.json();
      setTodos(response);
    } catch (error) {
      setIsError(String(error));
    } finally {
      setIsPending(false);
    }
  };

  const getClassName = (item) => {
    const classes = [];
    if (item.completed) classes.push(`item--completed`);
    return classes.join(` `);
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  useEffect(() => {
    if (todos.length) {
      setSortedTodos(todos.sort((a, b) => a.completed - b.completed));
    }
  }, [todos]);

  if (isPending) return <p>Loading...</p>;
  if (isError) return <p>{isError}</p>;

  return sortedTodos.length ? (
    <ul>
      {sortedTodos.map((item) => (
        <li key={item.id} className={getClassName(item)}>
          {item.title}
        </li>
      ))}
    </ul>
  ) : null;
}
