import Vue from "vue";
import { Module } from "vuex";
import { PokeApiServer } from "@/services/PokeApiServer";
import { FetchStatus } from "@/types/common/fetchStatus";
import { Pokemon, PokemonDetail } from "@/types/model/pokemon";
import { POKEMONS_PER_PAGE, PokemonState } from "@/types/store/pokemon";

const pokemonModule: Module<PokemonState, unknown> = {
  namespaced: true,
  state: (): PokemonState => ({
    pokemons: [],
    status: "pending",
    errorMessage: "",
    currentPage: 1,
    hasNextPage: false,
    detailStatusById: {},
    detailErrorMessageById: {},
  }),
  getters: {
    pokemons: (state) =>
      state.pokemons.slice(
        (state.currentPage - 1) * POKEMONS_PER_PAGE,
        state.currentPage * POKEMONS_PER_PAGE
      ),
    status: (state) => state.status,
    errorMessage: (state) => state.errorMessage,
    currentPage: (state) => state.currentPage,
    hasNextPage: (state) => state.hasNextPage,
    hasPreviousPage: (state) => state.currentPage > 1,
    detailStatusById: (state) => state.detailStatusById,
    detailErrorMessageById: (state) => state.detailErrorMessageById,
    getDetailStatus: (state) => (id: number) => state.detailStatusById[id],
    getDetailErrorMessage: (state) => (id: number) =>
      state.detailErrorMessageById[id],
  },
  mutations: {
    APPEND_POKEMONS(state, pokemons: Pokemon[]) {
      state.pokemons = [...state.pokemons, ...pokemons];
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
    SET_DETAIL_STATUS(
      state,
      { id, status }: { id: number; status: FetchStatus }
    ) {
      Vue.set(state.detailStatusById, id, status);
    },
    SET_DETAIL_ERROR_MESSAGE(
      state,
      { id, message }: { id: number; message: string }
    ) {
      Vue.set(state.detailErrorMessageById, id, message);
    },
    SET_POKEMON_DETAILS(
      state,
      { id, details }: { id: number; details: PokemonDetail }
    ) {
      const index = state.pokemons.findIndex((p) => p.id === id);
      if (index !== -1) {
        Vue.set(state.pokemons, index, {
          ...state.pokemons[index],
          details,
        });
      }
    },
    TOGGLE_FAVOURITE(state, id: number) {
      const index = state.pokemons.findIndex((p) => p.id === id);
      if (index !== -1) {
        const pokemon = state.pokemons[index];
        Vue.set(state.pokemons, index, {
          ...pokemon,
          isFavourite: !pokemon.isFavourite,
        });
      }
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
        commit("APPEND_POKEMONS", pokemons);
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
    async init({ commit, dispatch, state }) {
      if (state.pokemons.length >= POKEMONS_PER_PAGE) {
        commit("SET_CURRENT_PAGE", 1);
        return;
      }
      await dispatch("fetchPage", 1);
    },
    async nextPage({ commit, dispatch, state }) {
      const nextPage = state.currentPage + 1;

      if (state.pokemons.length >= nextPage * POKEMONS_PER_PAGE) {
        commit("SET_CURRENT_PAGE", nextPage);
        return;
      }
      if (state.hasNextPage) {
        await dispatch("fetchPage", nextPage);
      }
    },
    async prevPage({ commit, dispatch, state }) {
      if (state.currentPage <= 1) return;

      const prevPage = state.currentPage - 1;

      if (state.pokemons.length >= prevPage * POKEMONS_PER_PAGE) {
        commit("SET_CURRENT_PAGE", prevPage);
        return;
      }
      await dispatch("fetchPage", prevPage);
    },
    toggleFavourite({ commit }, id: number) {
      commit("TOGGLE_FAVOURITE", id);
    },
    async fetchPokemonDetail({ commit }, id: number) {
      commit("SET_DETAIL_STATUS", { id, status: "loading" });
      commit("SET_DETAIL_ERROR_MESSAGE", { id, message: "" });
      try {
        const details = await PokeApiServer.fetchPokemonById(id);
        commit("SET_POKEMON_DETAILS", { id, details });
        commit("SET_DETAIL_STATUS", { id, status: "success" });
      } catch (error) {
        commit("SET_DETAIL_STATUS", { id, status: "error" });
        commit("SET_DETAIL_ERROR_MESSAGE", {
          id,
          message:
            error instanceof Error
              ? error.message
              : "Failed to load pokemon details",
        });
      }
    },
  },
};

export default pokemonModule;
