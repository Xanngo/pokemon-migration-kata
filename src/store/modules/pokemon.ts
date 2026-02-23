import { Module } from "vuex";
import { PokeApiServer } from "@/services/PokeApiServer";
import { Pokemon } from "@/types/model/pokemon";
import { PokemonState } from "@/types/store/pokemon";

const pokemonModule: Module<PokemonState, unknown> = {
  namespaced: true,
  state: (): PokemonState => ({
    pokemons: [],
  }),
  getters: {
    pokemons: (state) => state.pokemons,
  },
  mutations: {
    SET_POKEMONS(state, pokemons: Pokemon[]) {
      state.pokemons = pokemons;
    },
  },
  actions: {
    async init({ commit }) {
      const pokemons = await PokeApiServer.fetchPokemons();
      commit("SET_POKEMONS", pokemons);
    },
  },
};

export default pokemonModule;
