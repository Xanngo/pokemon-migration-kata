<template>
  <v-btn icon small :color="favourite ? 'error' : undefined" @click="toggle">
    <v-icon>{{ favourite ? "mdi-heart" : "mdi-heart-outline" }}</v-icon>
  </v-btn>
</template>

<script lang="ts">
import Vue from "vue";

export default Vue.extend({
  name: "FavouriteButton",

  props: {
    favourite: {
      type: Boolean,
      default: false,
    },
  },

  methods: {
    toggle(): void {
      this.$emit("toggle");
    },
  },
});
</script>
