import { FetchStatus } from "@/types/common/fetchStatus";
import { Pokemon } from "@/types/model/pokemon";

export interface PokemonState {
  pokemons: Pokemon[];
  status: FetchStatus;
  errorMessage: string;
}
