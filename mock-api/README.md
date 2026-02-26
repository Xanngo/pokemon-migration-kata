# Favourites Mock API

Mock REST API for persisting which pokemons are marked as favourite. Data is stored in `db.json` to simulate a simple database. **Not part of the Kata.**

All operations use **only the pokemon id** (add and remove by pokemon id).

## Setup

```bash
cd mock-api
npm install
```

## Run

```bash
npm start
```

Server runs at **http://localhost:3001**.

## Data shape (Option A)

- **File:** `db.json` contains `{ "pokemonIds": [1, 4, 7] }`.
- Only the list of favourite pokemon ids is stored.

## Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET    | `/favourites` | Returns `{ "pokemonIds": number[] }`. |
| POST   | `/favourites` | Add a favourite. Body: `{ "pokemonId": 123 }`. |
| DELETE | `/favourites/:pokemonId` | Remove a favourite by pokemon id (e.g. `DELETE /favourites/123`). |

## CORS

CORS is enabled so the Vue app on another port can call this API.
