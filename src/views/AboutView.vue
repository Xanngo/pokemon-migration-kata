<template>
  <v-container class="fill-height" fluid>
    <v-row align="center" justify="center" class="fill-height">
      <v-col cols="12" md="10" lg="8">
        <v-card class="pa-8">
          <v-card-title class="display-1 mb-4"> About This Kata </v-card-title>

          <v-card-text>
            <v-row>
              <v-col cols="12">
                <h2 class="headline mb-4">Objective</h2>
                <p class="body-1 mb-6">
                  The objective of this kata is to migrate the application from
                  Vue 2 to Vue 3. This exercise provides hands-on experience
                  with the migration process, helping developers understand the
                  key differences and improvements between these two major
                  versions of Vue.js.
                </p>

                <h2 class="headline mb-4">Learning Goals</h2>
                <p class="body-1 mb-4">
                  Through this migration, students will learn:
                </p>
                <ul class="body-1 mb-6 pl-4">
                  <li>
                    The differences between Vue 2 and Vue 3 syntax and APIs
                  </li>
                  <li>How to refactor components using the Composition API</li>
                  <li>When state management is necessary and when it's not</li>
                  <li>Best practices for modern Vue 3 development</li>
                </ul>

                <v-alert type="info" outlined class="mb-6">
                  <strong>Key Insight:</strong> This kata demonstrates that
                  there is no need for a store (like Vuex) when state is only
                  used in a single page. This helps students understand when
                  global state management is truly necessary.
                </v-alert>

                <v-divider class="my-6"></v-divider>

                <div class="text-center">
                  <p class="body-2 grey--text mb-2">Created by</p>
                  <p class="headline">Matias Niklison @ Codurance</p>
                </div>
              </v-col>
            </v-row>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script lang="ts">
import Vue from "vue";

export default Vue.extend({
  name: "AboutView",
});
</script>
