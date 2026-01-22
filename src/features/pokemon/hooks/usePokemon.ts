import { useQuery } from "@tanstack/react-query"
import { fetchPokemonByName } from "../api/pokemon.api"
import { mapPokemon } from "../utils/mapPokemon"

export const usePokemon = (name: string) => {
  return useQuery({
    queryKey: ["pokemon", name],
    queryFn: () => fetchPokemonByName(name),
    select: mapPokemon,
    staleTime: 1000 * 60 * 10, // 10 minutes
  })
}
