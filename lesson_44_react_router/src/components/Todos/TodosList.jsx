import React from "react";
import { useLoaderData, Link, useSearchParams } from "react-router";
import { TODOS_SORT_ASC, TODOS_SORT_DESC } from "../../constants/todos";

export default function TodosList() {
  const todos = useLoaderData();

  const [searchParams] = useSearchParams();
  const sort = searchParams.get(`sort`);

  const sortedTodos = [...todos].sort((a, b) => {
    switch (sort) {
      case TODOS_SORT_ASC:
        return a.completed - b.completed;
      case TODOS_SORT_DESC:
        return b.completed - a.completed;
    }
  });

  const getClass = (item) => {
    const classes = [`todos__item`];
    if (item.completed) classes.push(`todos__item--completed`);

    return classes.join(` `);
  };

  return sortedTodos.length ? (
    <ul>
      {sortedTodos.map((item) => (
        <li key={item.id}>
          <Link to={`/todos/${item.id}`} className={getClass(item)}>
            {item.title}
          </Link>
        </li>
      ))}
    </ul>
  ) : null;
}
