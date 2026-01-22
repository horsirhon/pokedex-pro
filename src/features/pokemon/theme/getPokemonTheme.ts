import { pokemonTypeTheme } from "./pokemonTypeTheme";
import type { PokemonType } from "./pokemonTypeTheme";

export const getPokemonTheme = (types: string[]) => {
  const primary = types[0] as PokemonType;
  return pokemonTypeTheme[primary] ?? pokemonTypeTheme.normal;
};
