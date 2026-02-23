import { Module } from "vuex";
import { PokeApiServer } from "@/services/PokeApiServer";
import { FetchStatus } from "@/types/common/fetchStatus";
import { Pokemon } from "@/types/model/pokemon";
import { PokemonState } from "@/types/store/pokemon";

const pokemonModule: Module<PokemonState, unknown> = {
  namespaced: true,
  state: (): PokemonState => ({
    pokemons: [],
    status: "pending",
    errorMessage: "",
  }),
  getters: {
    pokemons: (state) => state.pokemons,
    status: (state) => state.status,
    errorMessage: (state) => state.errorMessage,
  },
  mutations: {
    SET_POKEMONS(state, pokemons: Pokemon[]) {
      state.pokemons = pokemons;
    },
    SET_STATUS(state, status: FetchStatus) {
      state.status = status;
    },
    SET_ERROR_MESSAGE(state, errorMessage: string) {
      state.errorMessage = errorMessage;
    },
  },
  actions: {
    async init({ commit }) {
      commit("SET_STATUS", "loading");
      commit("SET_ERROR_MESSAGE", "");
      try {
        const pokemons = await PokeApiServer.fetchPokemons();
        commit("SET_POKEMONS", pokemons);
        commit("SET_STATUS", "success");
      } catch (error) {
        commit("SET_STATUS", "error");
        commit(
          "SET_ERROR_MESSAGE",
          error instanceof Error ? error.message : "Failed to load pokemons"
        );
      }
    },
  },
};

export default pokemonModule;
