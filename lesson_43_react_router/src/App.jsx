import { useState } from "react";
import { createBrowserRouter, Navigate } from "react-router";
import { RouterProvider } from "react-router/dom";

import Root from "./routes/Root";
import ProductList from "./routes/ProductList";
import Product from "./routes/Product";
import Loader from "./components/Loader";

import Login from "./components/Login";
import Register from "./components/Register";

import AuthLayout from "./layouts/AuthLayout";
import NotFound from "./routes/NotFound";

import "./App.css";

const fetchProducts = async () => {
  try {
    const request = await fetch(
      `https://6af1f8e942c6561ced38dcd0.mockapi.io/products`,
    );
    return await request.json();
  } catch (error) {
    console.log(error);
  }
};

const fetchProduct = async ({ params }) => {
  try {
    const request = await fetch(
      `https://6af1f8e942c6561ced38dcd0.mockapi.io/products/${params.id}`,
    );
    return await request.json();
  } catch (error) {
    console.log(error);
  }
};

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const router = createBrowserRouter([
    {
      index: true,
      Component: Root,
    },
    {
      path: "/products",
      loader: fetchProducts,
      element: <ProductList />,
      hydrateFallbackElement: <Loader />,
    },
    {
      path: "/products/:id",
      loader: fetchProduct,
      element: <Product />,
      hydrateFallbackElement: <Loader />,
    },
    {
      path: `auth`,
      Component: AuthLayout,
      children: [
        {
          path: `login`,
          Component: Login,
        },
        {
          path: `register`,
          Component: Register,
        },
      ],
    },
    {
      path: "/auth",
      element: isLoggedIn ? <Auth /> : <Navigate to="/products" />,
    },
    {
      path: "*",
      Component: NotFound,
    },
  ]);

  return <RouterProvider router={router} />;
}
