import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import ThemeChangerLayout from "@/layouts/ThemeChangerLayout";
import PokemonList from "@/features/pokemon/components/PokemonList";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <ThemeChangerLayout />,
    children: [
      {
        index: true,
        element: <PokemonList />,
      },
    ],
  },
]);
