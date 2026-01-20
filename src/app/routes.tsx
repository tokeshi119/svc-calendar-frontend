import NotFound from "@/pages/error/NotFound";
import { createBrowserRouter } from "react-router-dom";

createBrowserRouter([
  {
    children: [{ path: `*`, element: <NotFound /> }],
  },
]);
