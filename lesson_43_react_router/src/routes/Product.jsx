import React from "react";
import { useLoaderData } from "react-router";

export default function Product() {
  const product = useLoaderData();

  return <div>Product: {product.title}</div>;
}
