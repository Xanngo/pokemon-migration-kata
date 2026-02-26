import {
  FetchPokemonListResult,
  PokeApiPokemonDetailResponse,
  PokeApiResponse,
} from "@/types/api/pokemon";
import { PokemonDetail } from "@/types/model/pokemon";

export class PokeApiServer {
  private static readonly BASE_URL = "https://pokeapi.co/api/v2";

  /**
   * Fetches the details of a single pokemon by id
   * @param id Pokemon id
   * @returns Promise with pokemon detail
   */
  static async fetchPokemonById(id: number): Promise<PokemonDetail> {
    const response = await fetch(`${this.BASE_URL}/pokemon/${id}`);

    if (!response.ok) {
      throw new Error(`Failed to fetch pokemon: ${response.statusText}`);
    }

    const data: PokeApiPokemonDetailResponse = await response.json();

    return {
      id: data.id,
      name: data.name,
      height: data.height,
      weight: data.weight,
      imageUrl: data.sprites.front_default,
      types: data.types.map((t) => t.type.name),
    };
  }

  /**
   * Fetches a page of pokemon from the PokeAPI
   * @param limit Number of pokemon per page
   * @param offset Number of pokemon to skip
   * @returns Promise with pokemon and whether there is a next page
   */
  static async fetchPokemonList(
    limit: number,
    offset: number
  ): Promise<FetchPokemonListResult> {
    const response = await fetch(
      `${this.BASE_URL}/pokemon?limit=${limit}&offset=${offset}`
    );

    if (!response.ok) {
      throw new Error(`Failed to fetch pokemon list: ${response.statusText}`);
    }

    const data: PokeApiResponse = await response.json();

    const pokemonList = data.results.map((item) => {
      const urlParts = item.url.split("/");
      const id = parseInt(urlParts[urlParts.length - 2], 10);
      return {
        id,
        name: item.name,
        url: item.url,
      };
    });

    return {
      pokemonList,
      hasNextPage: data.next !== null,
    };
  }
}
