const express = require("express");
const bodyParser = require("body-parser");
const { Pool } = require("pg");

const app = express();
app.use(bodyParser.json());

const pool = new Pool({
  host: "postgres",
  user: "postgres",
  password: "postgres",
  database: "notes"
});

app.get("/api/notes", async (req, res) => {
  const result = await pool.query("SELECT * FROM notes");
  res.json(result.rows);
});

app.post("/api/notes", async (req, res) => {
  const { text } = req.body;
  await pool.query("INSERT INTO notes(text) VALUES($1)", [text]);
  res.sendStatus(201);
});

app.listen(3000, () => console.log("Backend running on port 3000"));
