import { apiClient } from "@/lib/axios";

/* ========================
   API RESPONSE TYPES
======================== */

export interface PokemonListResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: {
    name: string;
    url: string;
  }[];
}

export interface PokemonResponse {
  id: number;
  name: string;
  sprites: {
    other: {
      ["official-artwork"]: {
        front_default: string;
      };
    };
  };
  types: {
    type: {
      name: string;
    };
  }[];
  stats: {
    base_stat: number;
    stat: {
      name: string;
    };
  }[];
}

/* ========================
   API CALLS
======================== */

export const fetchPokemonList = async (offset = 0, limit = 20) => {
  const { data } = await apiClient.get<PokemonListResponse>(
    `/pokemon?limit=${limit}&offset=${offset}`,
  );
  return data;
};

export const fetchPokemonByName = async (name: string) => {
  const { data } = await apiClient.get<PokemonResponse>(`/pokemon/${name}`);
  return data;
};
