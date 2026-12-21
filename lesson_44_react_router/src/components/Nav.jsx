import React from "react";
import { NavLink } from "react-router";

const nav = [
  {
    id: 1,
    path: `/`,
    title: `Home`,
  },
  {
    id: 2,
    path: `/todos`,
    title: `Todos`,
  },
];

export default function Nav() {
  const getClass = (props) => {
    const classes = [`nav__link`];
    if (props.isActive) classes.push(`nav__link--active`);

    return classes.join(` `);
  };

  return (
    <nav className="nav">
      <ul>
        {nav.map((item) => (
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
