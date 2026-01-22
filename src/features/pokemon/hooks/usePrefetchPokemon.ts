import { useQueryClient } from "@tanstack/react-query"
import { fetchPokemonByName } from "../api/pokemon.api"
import { mapPokemon } from "../utils/mapPokemon"

export const usePrefetchPokemon = () => {
  const queryClient = useQueryClient()

  return (name: string) => {
    queryClient.prefetchQuery({
      queryKey: ["pokemon", name],
      queryFn: async () => {
        const data = await fetchPokemonByName(name)
        return mapPokemon(data)
      },
      staleTime: 1000 * 60 * 10,
    })
  }
}
