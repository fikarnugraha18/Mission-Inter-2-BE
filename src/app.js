const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("Chill Movie API running");
});

module.exports = app;
