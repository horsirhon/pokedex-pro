import { useQuery } from "@tanstack/react-query";
import { fetchPokemonList } from "../api/pokemon.api";

const LIMIT = 20;

export const usePokemonList = (page: number) => {
  return useQuery({
    queryKey: ["pokemon", "list", page],
    queryFn: () => fetchPokemonList(page * LIMIT, LIMIT),
    placeholderData: (previousData) => previousData,
    staleTime: 1000 * 60 * 5,
  });
};
