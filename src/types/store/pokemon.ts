import { FetchStatus } from "@/types/common/fetchStatus";
import { Pokemon } from "@/types/model/pokemon";

export const POKEMON_PER_PAGE = 48;

export interface PokemonState {
  pokemon: Pokemon[];
  status: FetchStatus;
  errorMessage: string;
  currentPage: number;
  hasNextPage: boolean;
  /** Favourite pokemon ids loaded from the favourites API on init. */
  favouritePokemonIds: number[];
  detailStatusById: Record<number, FetchStatus>;
  detailErrorMessageById: Record<number, string>;
}
