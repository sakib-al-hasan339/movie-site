const movieModel = require("../models/movieSchema");
const cloudinary = require("../config/cloudinary");

const getUploadedUrl = (file) => {
  if (!file) return null;
  return file.path || file.secure_url || null;
};

const extractPublicId = (url, resourceType = "image") => {
  if (!url) return null;

  try {
    const segment = resourceType === "video" ? "/video/upload/" : "/image/upload/";
    const index = url.indexOf(segment);
    if (index === -1) return null;

    let path = url.substring(index + segment.length);
    path = path.replace(/^v\d+\//, "");

    const parts = path.split("/");
    const lastPart = parts[parts.length - 1];
    const dotIndex = lastPart.lastIndexOf(".");
    if (dotIndex !== -1) {
      parts[parts.length - 1] = lastPart.substring(0, dotIndex);
    }

    return decodeURIComponent(parts.join("/"));
  } catch {
    return null;
  }
};

const deleteCloudinaryAsset = async (url, resourceType) => {
  const publicId = extractPublicId(url, resourceType);
  if (!publicId) return;

  await cloudinary.uploader.destroy(publicId, { resource_type: resourceType });
};

const parseNumberField = (value) => {
  if (value === undefined || value === null || value === "") {
    return undefined;
  }
  const parsed = Number(value);
  return Number.isNaN(parsed) ? undefined : parsed;
};

const buildMoviePayload = (body) => {
  const payload = {};

  if (body.title !== undefined) payload.title = body.title;
  if (body.description !== undefined) payload.description = body.description;
  if (body.trailerUrl !== undefined) payload.trailerUrl = body.trailerUrl;
  if (body.director !== undefined) payload.director = body.director;
  if (body.genre !== undefined) payload.genre = body.genre;
  if (body.duration !== undefined) payload.duration = body.duration;

  const releaseYear = parseNumberField(body.releaseYear);
  if (releaseYear !== undefined) payload.releaseYear = releaseYear;

  const rating = parseNumberField(body.rating);
  if (rating !== undefined) payload.rating = rating;

  return payload;
};

const createMovie = async (req, res) => {



  try {
    const {
      title,
      description,
      trailerUrl,
      director,
      genre,
      duration,
      releaseYear,
      rating,
    } = req.body;

    const thumbnailFile = req.files?.thumbnail?.[0];
    const videoFile = req.files?.video?.[0];

    if (!title || !description) {
      return res.status(400).json({
        success: false,
        message: "Title and description are required",
      });
    }

    if (!thumbnailFile) {
      return res.status(400).json({
        success: false,
        message: "Thumbnail image is required",
      });
    }

    if (!videoFile) {
      return res.status(400).json({
        success: false,
        message: "Video file is required",
      });
    }

    const thumbnailUrl = getUploadedUrl(thumbnailFile);
    const videoUrl = getUploadedUrl(videoFile);

    const movie = await movieModel.create({
      title,
      description,
      thumbnail: thumbnailUrl,
      trailerUrl,
      videoUrl,
      director,
      genre,
      duration,
      releaseYear: parseNumberField(releaseYear),
      rating: parseNumberField(rating) ?? 0,
    });

    return res.status(201).json({
      success: true,
      message: "Movie created successfully",
      movie,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getAllMovies = async (req, res) => {
  try {
    const movies = await movieModel.find();
    return res.status(200).json(movies);
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Error fetching movies",
      error: error.message,
    });
  }
};

const getMovieById = async (req, res) => {
  try {
    const movie = await movieModel.findById(req.params.id);

    if (!movie) {
      return res.status(404).json({
        success: false,
        message: "Movie not found",
      });
    }

    return res.status(200).json(movie);
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Error fetching movie",
      error: error.message,
    });
  }
};

const updateMovie = async (req, res) => {
  try {
    const existingMovie = await movieModel.findById(req.params.id);

    if (!existingMovie) {
      return res.status(404).json({
        success: false,
        message: "Movie not found",
      });
    }

    const updateData = buildMoviePayload(req.body);

    const thumbnailFile = req.files?.thumbnail?.[0];
    const videoFile = req.files?.video?.[0];

    if (thumbnailFile) {
      const thumbnailUrl = getUploadedUrl(thumbnailFile);
      if (existingMovie.thumbnail) {
        await deleteCloudinaryAsset(existingMovie.thumbnail, "image");
      }
      updateData.thumbnail = thumbnailUrl;
    }

    if (videoFile) {
      const videoUrl = getUploadedUrl(videoFile);
      if (existingMovie.videoUrl) {
        await deleteCloudinaryAsset(existingMovie.videoUrl, "video");
      }
      updateData.videoUrl = videoUrl;
    }

    if (Object.keys(updateData).length === 0) {
      return res.status(400).json({
        success: false,
        message: "No valid fields provided to update",
      });
    }

    const movie = await movieModel.findByIdAndUpdate(req.params.id, updateData, {
      new: true,
      runValidators: true,
    });

    return res.status(200).json({
      success: true,
      message: "Movie updated successfully",
      movie,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const deleteMovie = async (req, res) => {
  try {
    const movie = await movieModel.findById(req.params.id);

    if (!movie) {
      return res.status(404).json({
        success: false,
        message: "Movie not found",
      });
    }

    if (movie.thumbnail) {
      await deleteCloudinaryAsset(movie.thumbnail, "image");
    }

    if (movie.videoUrl) {
      await deleteCloudinaryAsset(movie.videoUrl, "video");
    }

    await movieModel.findByIdAndDelete(req.params.id);

    return res.status(200).json({
      success: true,
      message: "Movie deleted successfully",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Error deleting movie",
      error: error.message,
    });
  }
};

module.exports = {
  createMovie,
  getAllMovies,
  getMovieById,
  updateMovie,
  deleteMovie,
};
