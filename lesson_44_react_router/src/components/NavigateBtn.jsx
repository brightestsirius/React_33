import React from "react";
import { useNavigate } from "react-router";

export default function NavigateBtn({ title = `Back`, path = `/` }) {
  const navigate = useNavigate();

  return <button onClick={() => navigate(path)}>{title}</button>;
}
