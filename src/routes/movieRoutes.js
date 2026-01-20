const express = require("express");
const router = express.Router();
const movieService = require("../services/movieService");

router.get("/", (req, res) => {
  movieService.getAllMovies((err, result) => {
    if (err) {
      return res.status(500).json(err);
    }
    res.json(result);
  });
});

router.post("/", (req, res) => {
  movieService.addMovie(req.body, (err) => {
    if (err) {
      return res.status(500).json(err);
    }
    res.json({ message: "Movie added" });
  });
});

router.patch("/:id", (req, res) => {
  const id = req.params.id;

  movieService.updateMovie(id, req.body, (err) => {
    if (err) {
      return res.status(500).json(err);
    }
    res.json({ message: "Movie updated" });
  });
});

router.delete("/:id", (req, res) => {
  const id = req.params.id;

  movieService.deleteMovie(id, (err) => {
    if (err) {
      return res.status(500).json(err);
    }
    res.json({ message: "Movie deleted" });
  });
});

module.exports = router;