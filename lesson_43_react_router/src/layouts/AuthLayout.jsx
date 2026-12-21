import React from "react";
import { Outlet } from "react-router";

import Menu from "./../components/Menu";

export default function AuthLayout() {
  return (
    <div>
      <h2>Auth Layout</h2>
      <Menu />
      <Outlet />
    </div>
  );
}
