# Pokémon Migration Kata

Hi and welcome to the team. We run a small Pokémon fan app that lets trainers browse creatures and mark their favourites. The app was built by a sharp developer who has since left for new adventures. **Your task is to migrate the application from Vue 2 to Vue 3** so we can keep up with the ecosystem and enjoy better performance and a cleaner API. First, an introduction to our system:

## Our system

- **Home** (`/`) - Landing page with an overview and navigation.
- **About** (`/about`) - Information about the app.
- **Pokémon** (`/pokemons`) - The main list of Pokémon with "favourite" toggles; favourites are persisted via a backend.

The app currently uses **Vue 2** with **Vuex** for state.

## Your task

Migrate the application from **Vue 2 to Vue 3**. In doing so you will:

- Follow TDD and SOLID principles
- Update syntax and APIs from Vue 2 to Vue 3 (e.g. Composition API, `setup`, reactivity).
- Refactor components toward the Composition API where it makes sense.
- Beware of the store: it has been poorly developed, you can change it as you desire. (Hint: do you need a store?).
- Keep the app working: same routes, same UI, same behaviour. The user must see no difference at all.

You may change any part of the front-end code (components, store, services, router) as long as the app still works correctly.

## Mock API (not part of the Kata)

**A mock API** has been provided to simulate a fixed back end for the kata. Do not modify it.

*Clarification:* The favourites are persisted by this mock API (see below). Your migration must keep talking to it in the same way: same endpoints, same request/response shapes. Only the Vue app is in scope.

### Setup

```bash
cd mock-api
npm install
```

### Run

```bash
npm start
```

Server runs at **http://localhost:3001**.
