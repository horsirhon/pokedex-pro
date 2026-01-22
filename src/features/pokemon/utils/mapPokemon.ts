import type { PokemonResponse } from "../api/pokemon.api";

export interface Pokemon {
  id: number;
  name: string;
  image: string;
  types: string[];
  stats: {
    name: string;
    value: number;
  }[];
}

export const mapPokemon = (data: PokemonResponse): Pokemon => ({
  id: data.id,
  name: data.name,
  image: data.sprites.other?.["official-artwork"]?.front_default || "",
  types: data.types.map((t) => t.type.name),
  stats: data.stats.map((s) => ({
    name: s.stat.name,
    value: s.base_stat,
  })),
});
