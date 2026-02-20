<template>
  <v-app>
    <v-app-bar app color="primary" dark>
      <div class="d-flex align-center">
        <v-img
          alt="Pokemon Logo"
          class="shrink mr-2"
          contain
          :src="require('./assets/International_Pokemon_logo.svg')"
          transition="scale-transition"
          max-width="120"
          height="40"
        />
      </div>

      <v-spacer></v-spacer>

      <v-tabs align-with-title>
        <v-tab to="/" exact>Home</v-tab>
        <v-tab to="/pokemon">Pokemons</v-tab>
        <v-tab to="/about">About</v-tab>
      </v-tabs>
    </v-app-bar>

    <v-main>
      <router-view />
    </v-main>

    <v-footer app color="primary" dark>
      <span>&copy; {{ new Date().getFullYear() }} Pokemon Migration Kata</span>
    </v-footer>
  </v-app>
</template>

<script lang="ts">
import Vue from "vue";

export default Vue.extend({
  name: "App",

  data: () => ({
    //
  }),
});
</script>
