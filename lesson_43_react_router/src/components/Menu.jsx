import React from "react";
import { NavLink } from "react-router";

const menu = [
  {
    id: 1,
    path: `/auth/login`,
    title: `Login`,
  },
  {
    id: 2,
    path: `/auth/register`,
    title: `Register`,
  },
];

export default function Menu() {
  const getClass = (value) => {
    const classes = [`menu__item`];
    if (value.isActive) classes.push(`menu__item--active`);

    return classes.join(` `);
  };

  return (
    <nav>
      <ul>
        {menu.map((item) => (
          <li key={item.id}>
            <NavLink to={item.path} className={getClass}>
              {item.title}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
