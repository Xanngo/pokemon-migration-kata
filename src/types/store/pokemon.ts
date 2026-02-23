import { FetchStatus } from "@/types/common/fetchStatus";
import { Pokemon } from "@/types/model/pokemon";

export const POKEMONS_PER_PAGE = 48;

export interface PokemonState {
  pokemons: Pokemon[];
  status: FetchStatus;
  errorMessage: string;
  currentPage: number;
  hasNextPage: boolean;
  detailStatusById: Record<number, FetchStatus>;
  detailErrorMessageById: Record<number, string>;
}
