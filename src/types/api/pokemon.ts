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

export interface FetchPokemonListResult {
  pokemonList: Pokemon[];
  hasNextPage: boolean;
}

export interface PokeApiPokemonDetailResponse {
  id: number;
  name: string;
  height: number;
  weight: number;
  sprites: {
    front_default: string | null;
  };
  types: Array<{
    slot: number;
    type: { name: string; url: string };
  }>;
}
