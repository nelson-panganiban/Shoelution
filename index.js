const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
  res.send(`
    <h1>Shoelution</h1>
    <p>Hello and welcome! Step into your next favorite pair of shoes.</p>
  `);
});

app.listen(PORT, () => {
  console.log("Server running at http://localhost:" + PORT);
});