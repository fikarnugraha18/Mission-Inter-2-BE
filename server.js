const express = require("express");
const app = express();

app.get("/", (req, res) => {
    res.send("Chill Movie API running");
})

app.use(express.json());


const movieRoutes = require("./src/routes/movieRoutes");


app.use("/api/movies", movieRoutes);

app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
