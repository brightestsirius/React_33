import { useLoaderData, Link } from "react-router";

export default function ProductList() {
  const products = useLoaderData();

  return products.length ? (
    <ul>
      {products.map((item) => (
        <li key={item.id}><Link to={`/products/${item.id}`}>{item.title}</Link></li>
      ))}
    </ul>
  ) : null;
}
