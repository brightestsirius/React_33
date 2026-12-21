import { createBrowserRouter } from "react-router";

import HomeRoute from "../routes/HomeRoute";
import TodosRoute from "../routes/TodosRoute";
import TodoRoute from "../routes/TodoRoute";

import RootLayout from "../layouts/RootLayout";

import Loader from "../components/Loader";

import { service } from "../services/todos";

const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      {
        index: true,
        Component: HomeRoute,
      },
      {
        path: `/todos`,
        loader: async ({ params }) => {
          let todos = await service.get();
          return todos;
        },
        shouldRevalidate: ({
          currentUrl,
          nextUrl,
          defaultShouldRevalidate,
        }) => {
          if (currentUrl.pathname === nextUrl.pathname) return false;
          return defaultShouldRevalidate;
        },
        Component: TodosRoute,
        HydrateFallback: Loader,
      },
      {
        path: `/todos/:id`,
        loader: async ({ params }) => {
          let todo = await service.get(params.id);
          return todo;
        },
        Component: TodoRoute,
        HydrateFallback: Loader,
      },
    ],
  },
]);

export default router;
