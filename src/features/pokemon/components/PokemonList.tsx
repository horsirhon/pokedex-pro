import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { usePokemonList } from "../hooks/usePokemonList"
import PokemonCard from "../components/PokemonCard"

export default function PokemonList() {
  const [page, setPage] = useState(0)
  const [allPokemon, setAllPokemon] = useState<
    { name: string; url: string; id?:string|number }[]
  >([])

  const { data, isLoading, isFetching, isError } =
    usePokemonList(page)

  // Append new results
  useEffect(() => {
    if (data?.results) {
      setAllPokemon((prev) => [
        ...prev,
        ...data.results,
      ])
    }
  }, [data])

  if (isError) {
    return <div>Failed to load Pokémon</div>
  }

  const hasMore = data?.results.length === 20

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Pokémon</h2>

      <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {allPokemon?.map((pokemon) => (
          <PokemonCard
            key={pokemon.name}
            name={pokemon.name}
            id={pokemon.id}
          />
        ))}

        {isLoading &&
          Array.from({ length: 8 }).map((_, i) => (
            <div
              key={i}
              className="h-56 rounded-md bg-muted"
            />
          ))}
      </div>

      {/* Load More */}
      <div className="flex justify-center pt-6">
        <Button
          onClick={() => setPage((p) => p + 1)}
          disabled={!hasMore || isFetching}
        >
          {isFetching ? "Loading..." : "Load more"}
        </Button>
      </div>
    </div>
  )
}
