<template>
  <v-container class="fill-height" fluid>
    <v-row align="center" justify="center" class="fill-height">
      <v-col cols="12" md="10" lg="8">
        <v-row align="center" justify="center" class="mb-8">
          <v-col cols="12" class="text-center">
            <v-img
              alt="Pokemon Logo"
              class="mx-auto mb-4"
              contain
              :src="require('../assets/International_Pokemon_logo.svg')"
              max-width="300"
              height="120"
            />
            <h1 class="display-2 font-weight-light mb-4">
              Welcome to the Pokémon Migration Kata
            </h1>
            <p class="subtitle-1 grey--text text--darken-1 mb-6">
              Explore the world of Pokemon and discover your favorites
            </p>
            <v-btn large color="primary" to="/pokemon" class="mt-4">
              Explore Pokemons
              <v-icon right>mdi-arrow-right</v-icon>
            </v-btn>
          </v-col>
        </v-row>
        <v-row>
          <v-col
            v-for="item in navigationItems"
            :key="item.title"
            cols="12"
            md="4"
          >
            <v-card
              :to="item.route"
              hover
              class="text-center pa-6"
              height="100%"
            >
              <v-icon size="64" :color="item.color" class="mb-4">
                {{ item.icon }}
              </v-icon>
              <h3 class="headline mb-2">{{ item.title }}</h3>
              <p class="body-2 grey--text">{{ item.description }}</p>
            </v-card>
          </v-col>
        </v-row>
      </v-col>
    </v-row>
  </v-container>
</template>

<script lang="ts">
import Vue from "vue";

export default Vue.extend({
  name: "HomeView",

  data: () => ({
    navigationItems: [
      {
        title: "Home",
        description: "You are here",
        icon: "mdi-home",
        route: "/",
        color: "primary",
      },
      {
        title: "Pokemons",
        description: "Browse and like your favorite Pokemon",
        icon: "mdi-pokeball",
        route: "/pokemon",
        color: "error",
      },
      {
        title: "About",
        description: "Learn more about this project",
        icon: "mdi-information",
        route: "/about",
        color: "info",
      },
    ],
  }),
});
</script>
