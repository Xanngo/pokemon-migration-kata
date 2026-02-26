import { FavouritesResponse } from "@/types/api/favourites";

export class FavouriteServer {
  private static readonly BASE_URL = "http://localhost:3001";

  /**
   * Fetches the list of favourite pokemon ids from the mock API.
   */
  static async getFavouritePokemonIds(): Promise<number[]> {
    const response = await fetch(`${this.BASE_URL}/favourites`);

    if (!response.ok) {
      throw new Error(`Failed to fetch favourites: ${response.statusText}`);
    }

    const data: FavouritesResponse = await response.json();
    return data.pokemonIds;
  }

  /**
   * Adds a pokemon as favourite (by pokemon id).
   */
  static async addFavourite(pokemonId: number): Promise<void> {
    const response = await fetch(`${this.BASE_URL}/favourites`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ pokemonId }),
    });

    if (!response.ok) {
      throw new Error(`Failed to add favourite: ${response.statusText}`);
    }
  }

  /**
   * Removes a favourite by pokemon id.
   */
  static async removeFavourite(pokemonId: number): Promise<void> {
    const response = await fetch(`${this.BASE_URL}/favourites/${pokemonId}`, {
      method: "DELETE",
    });

    if (!response.ok) {
      throw new Error(`Failed to remove favourite: ${response.statusText}`);
    }
  }
}
