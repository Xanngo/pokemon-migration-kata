const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const PORT = 3001;
const DB_PATH = path.join(__dirname, "db.json");

const app = express();
app.use(cors());
app.use(express.json());

function readDb() {
  const raw = fs.readFileSync(DB_PATH, "utf-8");
  return JSON.parse(raw);
}

function writeDb(data) {
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2), "utf-8");
}

/** GET /favourites → { pokemonIds: number[] } */
app.get("/favourites", (req, res) => {
  try {
    const db = readDb();
    res.json(db);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/** POST /favourites body: { pokemonId: number } → add by pokemon id */
app.post("/favourites", (req, res) => {
  try {
    const pokemonId = Number(req.body.pokemonId);
    if (!Number.isInteger(pokemonId) || pokemonId < 1) {
      return res.status(400).json({ error: "Invalid pokemonId" });
    }
    const db = readDb();
    if (!db.pokemonIds.includes(pokemonId)) {
      db.pokemonIds.push(pokemonId);
      writeDb(db);
    }
    res.status(201).json({ pokemonIds: db.pokemonIds });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/** DELETE /favourites/:pokemonId → remove by pokemon id */
app.delete("/favourites/:pokemonId", (req, res) => {
  try {
    const pokemonId = Number(req.params.pokemonId);
    if (!Number.isInteger(pokemonId)) {
      return res.status(400).json({ error: "Invalid pokemonId" });
    }
    const db = readDb();
    const index = db.pokemonIds.indexOf(pokemonId);
    if (index !== -1) {
      db.pokemonIds.splice(index, 1);
      writeDb(db);
    }
    res.status(200).json({ pokemonIds: db.pokemonIds });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`Favourites mock API at http://localhost:${PORT}`);
});
