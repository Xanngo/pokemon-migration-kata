<template>
  <v-card>
    <v-card-title class="d-flex align-center">
      <span class="text-capitalize flex-grow-1">{{ pokemon.name }}</span>
      <FavouriteButton
        :favourite="pokemon.isFavourite"
        @toggle="toggleFavourite"
      />
    </v-card-title>

    <v-progress-linear
      v-if="detailStatus === 'loading'"
      indeterminate
      color="primary"
      class="mx-4 mb-4"
    />

    <v-alert
      v-else-if="detailStatus === 'error'"
      type="error"
      dense
      class="mx-4 mb-4"
    >
      {{ detailErrorMessage }}
    </v-alert>

    <v-card-text v-else-if="pokemon.details">
      <v-img
        v-if="pokemon.details.imageUrl"
        :src="pokemon.details.imageUrl"
        contain
        max-height="96"
        class="mb-2"
      />
      <div class="body-2">
        <div>Height: {{ pokemon.details.height }}</div>
        <div>Weight: {{ pokemon.details.weight }}</div>
        <div v-if="pokemon.details.types.length">
          Types: {{ pokemon.details.types.join(", ") }}
        </div>
      </div>
    </v-card-text>
  </v-card>
</template>

<script lang="ts">
import Vue, { PropType } from "vue";
import { Pokemon } from "@/types/model/pokemon";
import FavouriteButton from "@/components/FavouriteButton.vue";

export default Vue.extend({
  name: "PokemonCard",

  components: {
    FavouriteButton,
  },

  props: {
    pokemon: {
      type: Object as PropType<Pokemon>,
      required: true,
    },
  },

  computed: {
    detailStatus(): string | undefined {
      return this.$store.getters["pokemon/getDetailStatus"](this.pokemon.id);
    },
    detailErrorMessage(): string {
      return (
        this.$store.getters["pokemon/getDetailErrorMessage"](this.pokemon.id) ||
        ""
      );
    },
  },

  methods: {
    toggleFavourite(): void {
      this.$store.dispatch("pokemon/toggleFavourite", this.pokemon.id);
    },
  },

  mounted(): void {
    if (this.pokemon.details === undefined) {
      this.$store.dispatch("pokemon/fetchPokemonDetail", this.pokemon.id);
    }
  },
});
</script>
