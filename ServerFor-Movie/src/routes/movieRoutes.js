const express = require("express");
const router = express.Router();
const movieController = require("../controllers/movieController");
const {
  uploadMovieFilesRequired,
  uploadMovieFilesOptional,
} = require("../middleware/upload");

router.post(
  "/movies",
  uploadMovieFilesRequired,
  movieController.createMovie
);

router.get("/movies", movieController.getAllMovies);

router.get("/movies/:id", movieController.getMovieById);

router.put(
  "/movies/:id",
  uploadMovieFilesOptional,
  movieController.updateMovie
);

router.delete("/movies/:id", movieController.deleteMovie);

module.exports = router;



