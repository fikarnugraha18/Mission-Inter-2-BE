const db = require("../config/database");

exports.getAllMovies = (callback) => {
  db.query("SELECT * FROM movies", callback);
};

exports.getMovieById = (id, callback) => {
  db.query("SELECT * FROM movies WHERE id = ?", [id], callback);
};

exports.addMovie = (data, callback) => {
  const { title, genre, rating, image } = data;
  db.query(
    "INSERT INTO movies (title, genre, rating, image) VALUES (?, ?, ?, ?)",
    [title, genre, rating, image],
    callback
  );
};

exports.updateMovie = (id, data, callback) => {
  const { title, genre, rating, image } = data;
  db.query(
    "UPDATE movies SET title=?, genre=?, rating=?, image=? WHERE id=?",
    [title, genre, rating, image, id],
    callback
  );
};

exports.deleteMovie = (id, callback) => {
  db.query("DELETE FROM movies WHERE id=?", [id], callback);
};
