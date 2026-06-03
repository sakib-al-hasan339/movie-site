const mongoose = require("mongoose");

const movieSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true
    },

    description: {
      type: String,
      required: true
    },

    thumbnail: {
      type: String,
      required: true
    },

    trailerUrl: {
      type: String
    },

    videoUrl: {
      type: String,
      required: true
    },

    director: {
      type: String
    },

    genre: {
      type: String
    },

    duration: {
      type: String
    },

    releaseYear: {
      type: Number
    },

    rating: {
      type: Number,
      default: 0
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("Movie", movieSchema);