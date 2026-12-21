import React from "react";
import { useParams } from "react-router";

export default function ConcertsCity() {
  const { city } = useParams();

  return <div>Concerts City: {city}</div>;
}
