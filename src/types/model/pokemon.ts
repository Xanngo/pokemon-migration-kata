export interface Pokemon {
  id: number;
  name: string;
  url: string;
  details?: PokemonDetail;
  isFavourite?: boolean;
}

export interface PokemonDetail {
  id: number;
  name: string;
  height: number;
  weight: number;
  imageUrl: string | null;
  types: string[];
}
