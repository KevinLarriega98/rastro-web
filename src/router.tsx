import { createBrowserRouter } from "react-router";
import { Layout } from "./components/layout/Layout";
import { ListingDetailPage } from "./features/listings/ListingDetailPage";
import { ListingsPage } from "./features/listings/ListingsPage";
import { NewListingPage } from "./features/listings/NewListingPage";
import { NotFoundPage } from "./pages/NotFoundPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <ListingsPage /> },
      { path: "listings/new", element: <NewListingPage /> },
      { path: "listings/:id", element: <ListingDetailPage /> },
      { path: "*", element: <NotFoundPage /> },
    ],
  },
]);
