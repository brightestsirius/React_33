import React from "react";
import { Outlet, useMatch } from "react-router";

export default function Root() {
  const isHome = useMatch(`/`);
  const isAbout = useMatch(`/about`);

  return (
    <div>
      <h1>Root</h1>
      {isHome ? (
        <div className="home">
          Home Route: <Outlet />
        </div>
      ) : isAbout ? (
        <div className="about">
          Aboute Route: <Outlet />
        </div>
      ) : (
        <Outlet />
      )}
    </div>
  );
}
