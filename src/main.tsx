import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./pages/home.tsx";
import Lista from "./pages/list.tsx";
import Error from "./pages/error.tsx";
import About from "./pages/about.tsx";
import Contact from "./pages/contact.tsx";
import Info from "./pages/info.tsx";
import Carro from "./pages/carro.tsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
    errorElement: <Error />,
  },
  {
    path: "/list",
    element: <Lista />,
  },
  {
    path: "/about",
    element: <About />,
  },
  {
    path: "/contact",
    element: <Contact />,
  },
  {
    path: "/info",
    element: <Info />,
  },
  {
    path: "/carro",
    element: <Carro />,
  },
]);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
