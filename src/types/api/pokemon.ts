import { Pokemon } from "@/types/model/pokemon";

export interface PokemonListItem {
  name: string;
  url: string;
}

export interface PokeApiResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: PokemonListItem[];
}

export interface FetchPokemonsResult {
  pokemons: Pokemon[];
  hasNextPage: boolean;
}
