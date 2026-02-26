# Favourites Mock API

This folder contains a **mock REST API** used to persist which Pokémon are marked as favourites. Data is stored in `db.json` to simulate a simple database. **You do not need to modify this server**. It exists so the Vue app has something to call.

All operations use **only the Pokémon id** (add and remove by id).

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

### Data shape

- **File:** `db.json` contains `{ "pokemonIds": [1, 4, 7] }`.
- Only the list of favourite Pokémon ids is stored.

### Endpoints

| Method   | Endpoint              | Description                                              |
|----------|------------------------|----------------------------------------------------------|
| `GET`    | `/favourites`          | Returns `{ "pokemonIds": number[] }`.                    |
| `POST`   | `/favourites`          | Add a favourite. Body: `{ "pokemonId": 123 }`.           |
| `DELETE` | `/favourites/:pokemonId` | Remove a favourite by id (e.g. `DELETE /favourites/123`). |

### CORS

CORS is enabled so the Vue app on another port can call this API.
