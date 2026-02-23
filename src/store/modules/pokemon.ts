import { Module } from "vuex";
import { PokeApiServer } from "@/services/PokeApiServer";
import { FetchStatus } from "@/types/common/fetchStatus";
import { Pokemon } from "@/types/model/pokemon";
import { POKEMONS_PER_PAGE, PokemonState } from "@/types/store/pokemon";

const pokemonModule: Module<PokemonState, unknown> = {
  namespaced: true,
  state: (): PokemonState => ({
    pokemons: [],
    status: "pending",
    errorMessage: "",
    currentPage: 1,
    hasNextPage: false,
  }),
  getters: {
    pokemons: (state) => state.pokemons,
    status: (state) => state.status,
    errorMessage: (state) => state.errorMessage,
    currentPage: (state) => state.currentPage,
    hasNextPage: (state) => state.hasNextPage,
    hasPreviousPage: (state) => state.currentPage > 1,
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
    SET_CURRENT_PAGE(state, currentPage: number) {
      state.currentPage = currentPage;
    },
    SET_HAS_NEXT_PAGE(state, hasNextPage: boolean) {
      state.hasNextPage = hasNextPage;
    },
  },
  actions: {
    async fetchPage({ commit }, page: number) {
      commit("SET_STATUS", "loading");
      commit("SET_ERROR_MESSAGE", "");
      try {
        const offset = (page - 1) * POKEMONS_PER_PAGE;
        const { pokemons, hasNextPage } = await PokeApiServer.fetchPokemons(
          POKEMONS_PER_PAGE,
          offset
        );
        commit("SET_POKEMONS", pokemons);
        commit("SET_CURRENT_PAGE", page);
        commit("SET_HAS_NEXT_PAGE", hasNextPage);
        commit("SET_STATUS", "success");
      } catch (error) {
        commit("SET_STATUS", "error");
        commit(
          "SET_ERROR_MESSAGE",
          error instanceof Error ? error.message : "Failed to load pokemons"
        );
      }
    },
    async init({ dispatch }) {
      await dispatch("fetchPage", 1);
    },
    async nextPage({ dispatch, state }) {
      if (state.hasNextPage) {
        await dispatch("fetchPage", state.currentPage + 1);
      }
    },
    async prevPage({ dispatch, state }) {
      if (state.currentPage > 1) {
        await dispatch("fetchPage", state.currentPage - 1);
      }
    },
  },
};

export default pokemonModule;
