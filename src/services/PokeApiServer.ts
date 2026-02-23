import { FetchPokemonsResult, PokeApiResponse } from "@/types/api/pokemon";
import { Pokemon } from "@/types/model/pokemon";

export class PokeApiServer {
  private static readonly BASE_URL = "https://pokeapi.co/api/v2";

  /**
   * Fetches a page of pokemons from the PokeAPI
   * @param limit Number of pokemons per page
   * @param offset Number of pokemons to skip
   * @returns Promise with pokemons and whether there is a next page
   */
  static async fetchPokemons(
    limit: number,
    offset: number
  ): Promise<FetchPokemonsResult> {
    const response = await fetch(
      `${this.BASE_URL}/pokemon?limit=${limit}&offset=${offset}`
    );

    if (!response.ok) {
      throw new Error(`Failed to fetch pokemons: ${response.statusText}`);
    }

    const data: PokeApiResponse = await response.json();

    const pokemons = data.results.map((item) => {
      const urlParts = item.url.split("/");
      const id = parseInt(urlParts[urlParts.length - 2], 10);
      return {
        id,
        name: item.name,
        url: item.url,
      };
    });

    return {
      pokemons,
      hasNextPage: data.next !== null,
    };
  }
}
