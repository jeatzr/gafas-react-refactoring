import { createBrowserRouter } from "react-router-dom";
import RootLayout from "../components/RootLayout";
import MarcasList from "../components/MarcasList";
import GafasList from "../components/GafasList";
import GafaDetail from "../components/GafaDetail";
import { marcasLoader } from "./loaders/marcas.loader";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      {
        path: "/",
        element: <MarcasList />,
        loader: marcasLoader,
      },

      {
        path: "/marca/:idmarca/gafas",
        element: <GafasList />,
      },
      {
        path: "/gafa/:idgafa",
        element: <GafaDetail />,
      },
    ],
  },
]);
