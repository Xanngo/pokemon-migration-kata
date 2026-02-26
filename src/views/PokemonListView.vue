<template>
  <v-container>
    <h1 class="mb-6">Pokemon List</h1>

    <v-progress-linear
      v-if="status === 'loading'"
      indeterminate
      color="primary"
      class="mb-4"
    />

    <v-alert
      v-else-if="status === 'error'"
      type="error"
      dismissible
      class="mb-4"
    >
      {{ errorMessage }}
    </v-alert>

    <template v-else-if="status === 'success'">
      <v-row>
        <v-col
          v-for="pokemon in pokemonPage"
          :key="pokemon.id"
          cols="12"
          sm="6"
          md="4"
          lg="3"
        >
          <PokemonCard :pokemon="pokemon" />
        </v-col>
      </v-row>

      <v-row align="center" justify="center" class="mt-6">
        <v-col cols="12" class="d-flex align-center justify-center">
          <v-btn
            :disabled="!hasPreviousPage || status === 'loading'"
            @click="prevPage"
          >
            Prev
          </v-btn>
          <span class="mx-4">Page {{ currentPage }}</span>
          <v-btn
            :disabled="!hasNextPage || status === 'loading'"
            @click="nextPage"
          >
            Next
          </v-btn>
        </v-col>
      </v-row>
    </template>
  </v-container>
</template>

<script lang="ts">
import Vue from "vue";
import { mapGetters, mapActions } from "vuex";
import PokemonCard from "@/components/PokemonCard.vue";

export default Vue.extend({
  name: "PokemonListView",

  components: {
    PokemonCard,
  },

  computed: {
    ...mapGetters("pokemon", [
      "pokemonPage",
      "status",
      "errorMessage",
      "currentPage",
      "hasNextPage",
      "hasPreviousPage",
    ]),
  },

  async mounted() {
    await this.init();
  },

  methods: {
    ...mapActions("pokemon", ["init", "nextPage", "prevPage"]),
  },
});
</script>
