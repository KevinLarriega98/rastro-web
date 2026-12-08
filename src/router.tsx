import { createBrowserRouter } from "react-router";
import { Layout } from "./components/layout/Layout";
import { ListingsPage } from "./features/listings/ListingsPage";
import { NotFoundPage } from "./pages/NotFoundPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <ListingsPage /> },
      { path: "*", element: <NotFoundPage /> },
    ],
  },
]);
