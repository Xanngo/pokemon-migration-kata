<template>
  <v-card>
    <v-card-title>{{ pokemon.name }}</v-card-title>
  </v-card>
</template>

<script lang="ts">
import Vue, { PropType } from "vue";
import { Pokemon } from "@/types/model/pokemon";

export default Vue.extend({
  name: "PokemonCard",

  props: {
    pokemon: {
      type: Object as PropType<Pokemon>,
      required: true,
    },
  },
});
</script>
