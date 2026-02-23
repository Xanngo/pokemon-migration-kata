import { PokeApiResponse } from "@/types/api/pokemon";
import { Pokemon } from "@/types/model/pokemon";

export class PokeApiServer {
  private static readonly BASE_URL = "https://pokeapi.co/api/v2";
  private static readonly POKEMON_LIMIT = 100;

  /**
   * Fetches the first 100 pokemons from the PokeAPI
   * @returns Promise with array of Pokemon objects
   */
  static async fetchPokemons(): Promise<Pokemon[]> {
    const response = await fetch(
      `${this.BASE_URL}/pokemon?limit=${this.POKEMON_LIMIT}`
    );

    if (!response.ok) {
      throw new Error(`Failed to fetch pokemons: ${response.statusText}`);
    }

    const data: PokeApiResponse = await response.json();

    // Extract ID from URL and create Pokemon objects
    return data.results.map((item) => {
      // Extract ID from URL (e.g., "https://pokeapi.co/api/v2/pokemon/1/")
      const urlParts = item.url.split("/");
      const id = parseInt(urlParts[urlParts.length - 2], 10);

      return {
        id,
        name: item.name,
        url: item.url,
      };
    });
  }
}
