export type PokemonType =
  | "fire"
  | "water"
  | "grass"
  | "electric"
  | "psychic"
  | "ice"
  | "dragon"
  | "dark"
  | "fairy"
  | "fighting"
  | "flying"
  | "poison"
  | "ground"
  | "rock"
  | "bug"
  | "ghost"
  | "steel"
  | "normal";

type TypeTheme = {
  border: string;
  bg: string;
  badge: string;
};

export const pokemonTypeTheme: Record<PokemonType, TypeTheme> = {
  fire: {
    border: "border-red-500/50",
    bg: "bg-red-500/5",
    badge: "bg-red-500 text-white",
  },
  water: {
    border: "border-blue-500/50",
    bg: "bg-blue-500/5",
    badge: "bg-blue-500 text-white",
  },
  grass: {
    border: "border-green-500/50",
    bg: "bg-green-500/5",
    badge: "bg-green-500 text-white",
  },
  electric: {
    border: "border-yellow-500/50",
    bg: "bg-yellow-500/10",
    badge: "bg-yellow-500 text-black",
  },

  /* sensible defaults */
  normal: {
    border: "border-border/60",
    bg: "bg-gradient-to-br from-muted/40 to-background",
    badge: "bg-background text-foreground border border-border/60",
  },

  // fallback-friendly
  psychic: {
    border: "border-pink-500/50",
    bg: "bg-pink-500/5",
    badge: "bg-pink-500 text-white",
  },
  ice: {
    border: "border-cyan-400/50",
    bg: "bg-cyan-400/5",
    badge: "bg-cyan-400 text-black",
  },
  dragon: {
    border: "border-indigo-600/50",
    bg: "bg-indigo-600/5",
    badge: "bg-indigo-600 text-white",
  },
  dark: {
    border: "border-zinc-700",
    bg: "bg-zinc-700/10",
    badge: "bg-zinc-700 text-white",
  },
  fairy: {
    border: "border-pink-300/60",
    bg: "bg-pink-300/10",
    badge: "bg-pink-300 text-black",
  },
  fighting: {
    border: "border-orange-700/50",
    bg: "bg-orange-700/10",
    badge: "bg-orange-700 text-white",
  },
  flying: {
    border: "border-sky-400/50",
    bg: "bg-sky-400/5",
    badge: "bg-sky-400 text-black",
  },
  poison: {
    border: "border-purple-600/50",
    bg: "bg-purple-600/5",
    badge: "bg-purple-600 text-white",
  },
  ground: {
    border: "border-amber-700/50",
    bg: "bg-amber-700/10",
    badge: "bg-amber-700 text-white",
  },
  rock: {
    border: "border-stone-500/50",
    bg: "bg-stone-500/10",
    badge: "bg-stone-500 text-white",
  },
  bug: {
    border: "border-lime-600/50",
    bg: "bg-lime-600/5",
    badge: "bg-lime-600 text-white",
  },
  ghost: {
    border: "border-violet-700/50",
    bg: "bg-violet-700/10",
    badge: "bg-violet-700 text-white",
  },
  steel: {
    border: "border-slate-400/50",
    bg: "bg-slate-400/10",
    badge: "bg-slate-400 text-black",
  },
};
