const multer = require("multer");
const { CloudinaryStorage } = require("multer-storage-cloudinary");
const cloudinary = require("../config/cloudinary");

const THUMBNAIL_FOLDER = "movie-site/thumbnails";
const VIDEO_FOLDER = "movie-site/videos";

const ALLOWED_IMAGE_MIMES = [
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
];

const ALLOWED_IMAGE_EXTENSIONS = ["jpg", "jpeg", "png", "webp"];

const ALLOWED_VIDEO_MIMES = [
  "video/mp4",
  "video/quicktime",
  "video/x-matroska",
  "video/webm",
];

const ALLOWED_VIDEO_EXTENSIONS = ["mp4", "mov", "mkv", "webm"];

const MAX_THUMBNAIL_SIZE = 5 * 1024 * 1024; // 5MB
const MAX_VIDEO_SIZE = 500 * 1024 * 1024; // 500MB

const getExtension = (filename = "") => {
  const parts = filename.split(".");
  return parts.length > 1 ? parts.pop().toLowerCase() : "";
};

const thumbnailStorage = new CloudinaryStorage({
  cloudinary,
  params: {
    folder: THUMBNAIL_FOLDER,
    resource_type: "image",
    allowed_formats: ALLOWED_IMAGE_EXTENSIONS,
  },
});

const videoStorage = new CloudinaryStorage({
  cloudinary,
  params: {
    folder: VIDEO_FOLDER,
    resource_type: "video",
    allowed_formats: ALLOWED_VIDEO_EXTENSIONS,
  },
});

const compositeStorage = {
  _handleFile(req, file, cb) {
    if (file.fieldname === "thumbnail") {
      return thumbnailStorage._handleFile(req, file, cb);
    }
    if (file.fieldname === "video") {
      return videoStorage._handleFile(req, file, cb);
    }
    return cb(
      new multer.MulterError("LIMIT_UNEXPECTED_FILE", file.fieldname)
    );
  },
  _removeFile(req, file, cb) {
    if (file.fieldname === "thumbnail" && thumbnailStorage._removeFile) {
      return thumbnailStorage._removeFile(req, file, cb);
    }
    if (file.fieldname === "video" && videoStorage._removeFile) {
      return videoStorage._removeFile(req, file, cb);
    }
    cb(null);
  },
};

const imageFileFilter = (req, file, cb) => {
  const ext = getExtension(file.originalname);
  const mimeValid = ALLOWED_IMAGE_MIMES.includes(file.mimetype);
  const extValid = ALLOWED_IMAGE_EXTENSIONS.includes(ext);

  if (mimeValid && extValid) {
    return cb(null, true);
  }

  cb(
    new Error(
      "Invalid thumbnail. Allowed types: jpg, jpeg, png, webp"
    )
  );
};

const videoFileFilter = (req, file, cb) => {
  const ext = getExtension(file.originalname);
  const mimeValid = ALLOWED_VIDEO_MIMES.includes(file.mimetype);
  const extValid = ALLOWED_VIDEO_EXTENSIONS.includes(ext);

  if (mimeValid && extValid) {
    return cb(null, true);
  }

  cb(
    new Error("Invalid video. Allowed types: mp4, mov, mkv, webm")
  );
};

const fileFilter = (req, file, cb) => {
  if (file.fieldname === "thumbnail") {
    return imageFileFilter(req, file, cb);
  }
  if (file.fieldname === "video") {
    return videoFileFilter(req, file, cb);
  }
  cb(new multer.MulterError("LIMIT_UNEXPECTED_FILE", file.fieldname));
};

const upload = multer({
  storage: compositeStorage,
  fileFilter,
  limits: {
    fileSize: MAX_VIDEO_SIZE,
    files: 2,
  },
});

const validateFileSizes = (req, res, next) => {
  const thumbnailFile = req.files?.thumbnail?.[0];
  const videoFile = req.files?.video?.[0];

  if (thumbnailFile && thumbnailFile.size > MAX_THUMBNAIL_SIZE) {
    return res.status(400).json({
      success: false,
      message: "Thumbnail must be 5MB or smaller",
    });
  }

  if (videoFile && videoFile.size > MAX_VIDEO_SIZE) {
    return res.status(400).json({
      success: false,
      message: "Video must be 500MB or smaller",
    });
  }

  next();
};

const uploadMovieFiles = upload.fields([
  { name: "thumbnail", maxCount: 1 },
  { name: "video", maxCount: 1 },
]);

const uploadMovieFilesOptional = (req, res, next) => {
  upload.fields([
    { name: "thumbnail", maxCount: 1 },
    { name: "video", maxCount: 1 },
  ])(req, res, (err) => {
    if (err) {
      return handleMulterError(err, req, res, next);
    }
    validateFileSizes(req, res, next);
  });
};

const uploadMovieFilesRequired = (req, res, next) => {
  uploadMovieFiles(req, res, (err) => {
    if (err) {
      return handleMulterError(err, req, res, next);
    }
    validateFileSizes(req, res, next);
  });
};

const handleMulterError = (err, req, res, next) => {
  if (err instanceof multer.MulterError) {
    if (err.code === "LIMIT_FILE_SIZE") {
      return res.status(400).json({
        success: false,
        message: "File too large. Thumbnail max 5MB, video max 500MB",
      });
    }
    if (err.code === "LIMIT_UNEXPECTED_FILE") {
      return res.status(400).json({
        success: false,
        message: `Unexpected field: ${err.field}. Use 'thumbnail' and 'video' only`,
      });
    }
    return res.status(400).json({
      success: false,
      message: err.message,
    });
  }

  if (err) {
    return res.status(400).json({
      success: false,
      message: err.message,
    });
  }

  next(err);
};

module.exports = {
  uploadMovieFilesRequired,
  uploadMovieFilesOptional,
  handleMulterError,
  THUMBNAIL_FOLDER,
  VIDEO_FOLDER,
};
