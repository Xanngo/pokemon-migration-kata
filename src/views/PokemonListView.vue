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

    <v-row v-else-if="status === 'success'">
      <v-col
        v-for="pokemon in pokemons"
        :key="pokemon.id"
        cols="12"
        sm="6"
        md="4"
        lg="3"
      >
        <PokemonCard :pokemon="pokemon" />
      </v-col>
    </v-row>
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
    ...mapGetters("pokemon", ["pokemons", "status", "errorMessage"]),
  },

  async mounted() {
    await this.init();
  },

  methods: {
    ...mapActions("pokemon", ["init"]),
  },
});
</script>
