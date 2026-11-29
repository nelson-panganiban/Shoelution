const express = require("express");
const app = express();
const port = 3000;

app.get("/", (req, res) => {
  res.send(`
    <h1>Shoelution</h1>
    <p>Hello and welcome! Step into your next favorite pair of shoes.</p>
    <h2>Products</h2>
    <ol>
      <li>Nike</li>
      <li>Converse</li> 
      <li>Adidas</li>
    </ol>
  `);
});

app.listen(port, () => {
  console.log(Server running on http://localhost:${port});
});
