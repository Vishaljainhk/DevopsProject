const express = require("express");
const jwt = require("jsonwebtoken");
const app = express();

app.use(express.json());

const SECRET = "mysecret";

app.post("/login", (req, res) => {
  const { username } = req.body;
  const token = jwt.sign({ username }, SECRET, { expiresIn: "1h" });
  res.json({ token });
});

app.get("/verify", (req, res) => {
  const token = req.headers["authorization"];
  try {
    const decoded = jwt.verify(token, SECRET);
    res.json(decoded);
  } catch {
    res.sendStatus(403);
  }
});

app.listen(4000, () => console.log("Auth service running on port 4000"));
