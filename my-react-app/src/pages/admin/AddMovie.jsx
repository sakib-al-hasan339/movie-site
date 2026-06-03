import { useCallback, useEffect, useState } from "react";
import {
  Film,
  ImagePlus,
  Loader2,
  Sparkles,
  Upload,
  Video,
  X,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import API from "../../api/api";

const INITIAL_FORM = {
  title: "",
  description: "",
  director: "",
  genre: "",
  duration: "",
  releaseYear: "",
  rating: "",
  trailerUrl: "",
};

const DESCRIPTION_MAX = 2000;

const formatFileSize = (bytes) => {
  if (!bytes && bytes !== 0) return "—";
  const mb = bytes / (1024 * 1024);
  return `${mb.toFixed(2)} MB`;
};

const formatDuration = (seconds) => {
  if (!seconds || Number.isNaN(seconds)) return "—";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, "0")}`;
};

function Toast({ toast, onClose }) {
  if (!toast) return null;

  const isSuccess = toast.type === "success";

  return (
    <div
      className="fixed top-6 right-6 z-[100] transition-all duration-300"
      role="alert"
    >
      <div
        className={`flex items-start gap-4 min-w-[320px] max-w-md px-5 py-4 rounded-2xl border backdrop-blur-2xl shadow-2xl ${
          isSuccess
            ? "bg-emerald-500/10 border-emerald-400/30 text-emerald-50"
            : "bg-red-500/10 border-red-400/30 text-red-50"
        }`}
      >
        {isSuccess ? (
          <CheckCircle2 className="w-6 h-6 text-emerald-400 shrink-0 mt-0.5" />
        ) : (
          <AlertCircle className="w-6 h-6 text-red-400 shrink-0 mt-0.5" />
        )}
        <div className="flex-1">
          <p className="font-semibold text-sm">
            {isSuccess ? "Success" : "Upload failed"}
          </p>
          <p className="text-sm opacity-90 mt-1">{toast.message}</p>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="p-1 rounded-lg hover:bg-white/10 transition-colors"
          aria-label="Dismiss"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

export default function AddMovie() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [thumbnailFile, setThumbnailFile] = useState(null);
  const [videoFile, setVideoFile] = useState(null);
  const [thumbnailPreview, setThumbnailPreview] = useState(null);
  const [thumbnailDimensions, setThumbnailDimensions] = useState(null);
  const [videoMeta, setVideoMeta] = useState({
    name: "",
    size: 0,
    duration: null,
  });
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null);
  const [fieldErrors, setFieldErrors] = useState({});

  const showToast = useCallback((type, message) => {
    setToast({ type, message });
    const timer = setTimeout(() => setToast(null), 5000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!thumbnailFile) {
      setThumbnailPreview(null);
      setThumbnailDimensions(null);
      return undefined;
    }

    const url = URL.createObjectURL(thumbnailFile);
    setThumbnailPreview(url);

    const img = new Image();
    img.onload = () => {
      setThumbnailDimensions({
        width: img.naturalWidth,
        height: img.naturalHeight,
      });
    };
    img.src = url;

    return () => URL.revokeObjectURL(url);
  }, [thumbnailFile]);

  useEffect(() => {
    if (!videoFile) {
      setVideoMeta({ name: "", size: 0, duration: null });
      return undefined;
    }

    const url = URL.createObjectURL(videoFile);
    setVideoMeta({
      name: videoFile.name,
      size: videoFile.size,
      duration: null,
    });

    const video = document.createElement("video");
    video.preload = "metadata";
    video.onloadedmetadata = () => {
      setVideoMeta((prev) => ({
        ...prev,
        duration: video.duration,
      }));
    };
    video.src = url;

    return () => {
      video.src = "";
      URL.revokeObjectURL(url);
    };
  }, [videoFile]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setFieldErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleThumbnailChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setThumbnailFile(file);
    setFieldErrors((prev) => ({ ...prev, thumbnail: "" }));
  };

  const handleVideoChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setVideoFile(file);
    setFieldErrors((prev) => ({ ...prev, video: "" }));
  };

  const resetForm = () => {
    setForm(INITIAL_FORM);
    setThumbnailFile(null);
    setVideoFile(null);
    setThumbnailPreview(null);
    setThumbnailDimensions(null);
    setVideoMeta({ name: "", size: 0, duration: null });
    setFieldErrors({});
  };

  const validateForm = () => {
    const errors = {};

    if (!form.title.trim()) {
      errors.title = "Movie title is required";
    }

    if (!form.description.trim()) {
      errors.description = "Description is required";
    }

    if (!thumbnailFile) {
      errors.thumbnail = "Thumbnail image is required";
    }

    if (!videoFile) {
      errors.video = "Video file is required";
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      showToast("error", "Please fill in all required fields.");
      return;
    }

    const formData = new FormData();
    formData.append("title", form.title.trim());
    formData.append("description", form.description.trim());
    formData.append("director", form.director.trim());
    formData.append("genre", form.genre.trim());
    formData.append("duration", form.duration.trim());
    formData.append("releaseYear", form.releaseYear);
    formData.append("rating", form.rating);
    formData.append("trailerUrl", form.trailerUrl.trim());
    formData.append("thumbnail", thumbnailFile);
    formData.append("video", videoFile);

    setLoading(true);

    try {
      const { data } = await API.post("/movies", formData);

      showToast(
        "success",
        data?.message || "Movie created successfully and added to the catalog."
      );
      resetForm();
    } catch (err) {
      const message =
        err.response?.data?.message ||
        err.message ||
        "Something went wrong while uploading the movie.";
      showToast("error", message);
    } finally {
      setLoading(false);
    }
  };

  const descriptionCount = form.description.length;

  return (
    <div className="min-h-screen bg-[#050816] text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:60px_60px]" />
      <div className="absolute top-[-200px] left-[-100px] w-[600px] h-[600px] bg-violet-600/20 rounded-full blur-[160px]" />
      <div className="absolute bottom-[-250px] right-[-120px] w-[650px] h-[650px] bg-rose-600/15 rounded-full blur-[180px]" />
      <div className="absolute top-[30%] right-[20%] w-[400px] h-[400px] bg-cyan-500/10 rounded-full blur-[140px]" />

      <Toast toast={toast} onClose={() => setToast(null)} />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
        <header className="mb-10 lg:mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-xl mb-5">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span className="text-xs uppercase tracking-[0.2em] text-gray-300">
              Admin Studio
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
            <span className="bg-gradient-to-r from-white via-violet-200 to-rose-200 bg-clip-text text-transparent">
              Add New Movie
            </span>
          </h1>
          <p className="mt-3 text-gray-400 max-w-2xl text-sm sm:text-base">
            Upload catalog assets to Cloudinary and publish a new title to your
            streaming library.
          </p>
        </header>

        <form onSubmit={handleSubmit}>
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-10">
            {/* LEFT — Form */}
            <div className="rounded-3xl border border-white/10 bg-white/[0.04] backdrop-blur-2xl p-6 sm:p-8 shadow-[0_8px_32px_rgba(0,0,0,0.4)] hover:border-white/15 transition-colors">
              <div className="flex items-center gap-3 mb-8">
                <div className="p-2.5 rounded-xl bg-gradient-to-br from-violet-500/30 to-rose-500/30 border border-white/10">
                  <Film className="w-5 h-5 text-violet-200" />
                </div>
                <h2 className="text-lg font-semibold">Movie Information</h2>
              </div>

              <div className="space-y-5">
                <div>
                  <label className="block text-xs font-medium text-gray-400 uppercase tracking-wider mb-2">
                    Movie Title <span className="text-rose-400">*</span>
                  </label>
                  <input
                    type="text"
                    name="title"
                    value={form.title}
                    onChange={handleChange}
                    placeholder="e.g. Inception"
                    className={`w-full px-4 py-3 rounded-xl bg-white/5 border text-white placeholder:text-gray-500 outline-none transition-all focus:ring-2 focus:ring-violet-500/40 focus:border-violet-400/50 ${
                      fieldErrors.title
                        ? "border-red-400/60"
                        : "border-white/10 hover:border-white/20"
                    }`}
                  />
                  {fieldErrors.title && (
                    <p className="mt-1.5 text-xs text-red-400">
                      {fieldErrors.title}
                    </p>
                  )}
                </div>

                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-xs font-medium text-gray-400 uppercase tracking-wider">
                      Description <span className="text-rose-400">*</span>
                    </label>
                    <span
                      className={`text-xs ${
                        descriptionCount > DESCRIPTION_MAX
                          ? "text-red-400"
                          : "text-gray-500"
                      }`}
                    >
                      {descriptionCount} / {DESCRIPTION_MAX}
                    </span>
                  </div>
                  <textarea
                    name="description"
                    value={form.description}
                    onChange={handleChange}
                    rows={5}
                    maxLength={DESCRIPTION_MAX}
                    placeholder="Write a compelling synopsis for the movie..."
                    className={`w-full px-4 py-3 rounded-xl bg-white/5 border text-white placeholder:text-gray-500 outline-none resize-none transition-all focus:ring-2 focus:ring-violet-500/40 focus:border-violet-400/50 ${
                      fieldErrors.description
                        ? "border-red-400/60"
                        : "border-white/10 hover:border-white/20"
                    }`}
                  />
                  {fieldErrors.description && (
                    <p className="mt-1.5 text-xs text-red-400">
                      {fieldErrors.description}
                    </p>
                  )}
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-medium text-gray-400 uppercase tracking-wider mb-2">
                      Director
                    </label>
                    <input
                      type="text"
                      name="director"
                      value={form.director}
                      onChange={handleChange}
                      placeholder="Christopher Nolan"
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-gray-500 outline-none hover:border-white/20 focus:ring-2 focus:ring-violet-500/40 focus:border-violet-400/50 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-400 uppercase tracking-wider mb-2">
                      Genre
                    </label>
                    <input
                      type="text"
                      name="genre"
                      value={form.genre}
                      onChange={handleChange}
                      placeholder="Sci-Fi"
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-gray-500 outline-none hover:border-white/20 focus:ring-2 focus:ring-violet-500/40 focus:border-violet-400/50 transition-all"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-medium text-gray-400 uppercase tracking-wider mb-2">
                      Duration
                    </label>
                    <input
                      type="text"
                      name="duration"
                      value={form.duration}
                      onChange={handleChange}
                      placeholder="148 min"
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-gray-500 outline-none hover:border-white/20 focus:ring-2 focus:ring-violet-500/40 focus:border-violet-400/50 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-400 uppercase tracking-wider mb-2">
                      Release Year
                    </label>
                    <input
                      type="number"
                      name="releaseYear"
                      value={form.releaseYear}
                      onChange={handleChange}
                      placeholder="2010"
                      min="1900"
                      max="2100"
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-gray-500 outline-none hover:border-white/20 focus:ring-2 focus:ring-violet-500/40 focus:border-violet-400/50 transition-all"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-medium text-gray-400 uppercase tracking-wider mb-2">
                      Rating
                    </label>
                    <input
                      type="number"
                      name="rating"
                      value={form.rating}
                      onChange={handleChange}
                      placeholder="8.8"
                      min="0"
                      max="10"
                      step="0.1"
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-gray-500 outline-none hover:border-white/20 focus:ring-2 focus:ring-violet-500/40 focus:border-violet-400/50 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-400 uppercase tracking-wider mb-2">
                      Trailer URL
                    </label>
                    <input
                      type="url"
                      name="trailerUrl"
                      value={form.trailerUrl}
                      onChange={handleChange}
                      placeholder="https://youtube.com/watch?v=..."
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-gray-500 outline-none hover:border-white/20 focus:ring-2 focus:ring-violet-500/40 focus:border-violet-400/50 transition-all"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-5 pt-2">
                  <div>
                    <label className="block text-xs font-medium text-gray-400 uppercase tracking-wider mb-2">
                      Thumbnail <span className="text-rose-400">*</span>
                    </label>
                    <label
                      className={`flex flex-col items-center justify-center gap-2 px-4 py-6 rounded-xl border-2 border-dashed cursor-pointer transition-all hover:bg-white/[0.06] ${
                        fieldErrors.thumbnail
                          ? "border-red-400/50 bg-red-500/5"
                          : "border-white/15 bg-white/[0.02] hover:border-violet-400/40"
                      }`}
                    >
                      <ImagePlus className="w-8 h-8 text-violet-300" />
                      <span className="text-sm text-gray-300">
                        {thumbnailFile ? thumbnailFile.name : "Choose image"}
                      </span>
                      <span className="text-xs text-gray-500">
                        JPG, PNG, WEBP
                      </span>
                      <input
                        type="file"
                        accept="image/jpeg,image/jpg,image/png,image/webp"
                        onChange={handleThumbnailChange}
                        className="hidden"
                      />
                    </label>
                    {fieldErrors.thumbnail && (
                      <p className="mt-1.5 text-xs text-red-400">
                        {fieldErrors.thumbnail}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-gray-400 uppercase tracking-wider mb-2">
                      Video <span className="text-rose-400">*</span>
                    </label>
                    <label
                      className={`flex flex-col items-center justify-center gap-2 px-4 py-6 rounded-xl border-2 border-dashed cursor-pointer transition-all hover:bg-white/[0.06] ${
                        fieldErrors.video
                          ? "border-red-400/50 bg-red-500/5"
                          : "border-white/15 bg-white/[0.02] hover:border-rose-400/40"
                      }`}
                    >
                      <Video className="w-8 h-8 text-rose-300" />
                      <span className="text-sm text-gray-300 truncate max-w-full px-2">
                        {videoFile ? videoFile.name : "Choose video"}
                      </span>
                      <span className="text-xs text-gray-500">
                        MP4, MOV, MKV, WEBM
                      </span>
                      <input
                        type="file"
                        accept="video/mp4,video/quicktime,video/x-matroska,video/webm"
                        onChange={handleVideoChange}
                        className="hidden"
                      />
                    </label>
                    {fieldErrors.video && (
                      <p className="mt-1.5 text-xs text-red-400">
                        {fieldErrors.video}
                      </p>
                    )}
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full mt-4 flex items-center justify-center gap-3 py-4 rounded-2xl font-semibold text-white bg-gradient-to-r from-violet-600 via-fuchsia-600 to-rose-600 hover:from-violet-500 hover:via-fuchsia-500 hover:to-rose-500 shadow-lg shadow-violet-900/40 transition-all disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:from-violet-600"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Uploading Movie...
                    </>
                  ) : (
                    <>
                      <Upload className="w-5 h-5" />
                      Publish Movie
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* RIGHT — Previews */}
            <div className="space-y-6">
              <div className="rounded-3xl border border-white/10 bg-white/[0.04] backdrop-blur-2xl p-6 sm:p-8 shadow-[0_8px_32px_rgba(0,0,0,0.4)] hover:border-white/15 transition-colors">
                <h2 className="text-lg font-semibold mb-6 flex items-center gap-2">
                  <ImagePlus className="w-5 h-5 text-violet-300" />
                  Thumbnail Preview
                </h2>

                <div className="aspect-[2/3] max-h-[420px] mx-auto rounded-2xl overflow-hidden border border-white/10 bg-black/40 relative group">
                  {thumbnailPreview ? (
                    <img
                      src={thumbnailPreview}
                      alt="Thumbnail preview"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-gray-500 gap-3">
                      <ImagePlus className="w-12 h-12 opacity-40" />
                      <p className="text-sm">No thumbnail selected</p>
                    </div>
                  )}
                  {thumbnailPreview && (
                    <div className="absolute inset-0 bg-gradient-to-t from-[#050816] via-transparent to-transparent opacity-80 pointer-events-none" />
                  )}
                </div>

                <div className="mt-5 grid grid-cols-2 gap-3 text-sm">
                  <div className="rounded-xl bg-white/5 border border-white/10 px-4 py-3">
                    <p className="text-gray-500 text-xs uppercase tracking-wider mb-1">
                      Dimensions
                    </p>
                    <p className="font-medium text-gray-200">
                      {thumbnailDimensions
                        ? `${thumbnailDimensions.width} × ${thumbnailDimensions.height}px`
                        : "—"}
                    </p>
                  </div>
                  <div className="rounded-xl bg-white/5 border border-white/10 px-4 py-3">
                    <p className="text-gray-500 text-xs uppercase tracking-wider mb-1">
                      File Size
                    </p>
                    <p className="font-medium text-gray-200">
                      {thumbnailFile
                        ? formatFileSize(thumbnailFile.size)
                        : "—"}
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-3xl border border-white/10 bg-white/[0.04] backdrop-blur-2xl p-6 sm:p-8 shadow-[0_8px_32px_rgba(0,0,0,0.4)] hover:border-white/15 transition-colors">
                <h2 className="text-lg font-semibold mb-6 flex items-center gap-2">
                  <Video className="w-5 h-5 text-rose-300" />
                  Video Information
                </h2>

                <div className="space-y-4">
                  <div className="rounded-xl bg-white/5 border border-white/10 px-4 py-4">
                    <p className="text-gray-500 text-xs uppercase tracking-wider mb-1">
                      File Name
                    </p>
                    <p className="font-medium text-gray-200 truncate">
                      {videoMeta.name || "—"}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-xl bg-white/5 border border-white/10 px-4 py-3">
                      <p className="text-gray-500 text-xs uppercase tracking-wider mb-1">
                        Size
                      </p>
                      <p className="font-medium text-gray-200">
                        {videoFile ? formatFileSize(videoMeta.size) : "—"}
                      </p>
                    </div>
                    <div className="rounded-xl bg-white/5 border border-white/10 px-4 py-3">
                      <p className="text-gray-500 text-xs uppercase tracking-wider mb-1">
                        Duration
                      </p>
                      <p className="font-medium text-gray-200">
                        {videoMeta.duration != null
                          ? formatDuration(videoMeta.duration)
                          : videoFile
                            ? "Loading..."
                            : "—"}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="rounded-3xl border border-white/10 bg-white/[0.04] backdrop-blur-2xl p-6 shadow-[0_8px_32px_rgba(0,0,0,0.4)]">
                <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">
                  Upload Status
                </h2>
                <div className="flex items-center gap-4">
                  <div
                    className={`w-3 h-3 rounded-full ${
                      loading
                        ? "bg-amber-400 animate-pulse"
                        : toast?.type === "success"
                          ? "bg-emerald-400"
                          : "bg-gray-600"
                    }`}
                  />
                  <p className="text-sm text-gray-300">
                    {loading
                      ? "Uploading to Cloudinary & saving to database..."
                      : toast?.type === "success"
                        ? "Last upload completed successfully"
                        : "Ready to publish"}
                  </p>
                </div>
                {(thumbnailFile || videoFile) && !loading && (
                  <ul className="mt-4 space-y-2 text-xs text-gray-500">
                    <li>
                      • Thumbnail:{" "}
                      {thumbnailFile ? "Selected" : "Missing (required)"}
                    </li>
                    <li>
                      • Video: {videoFile ? "Selected" : "Missing (required)"}
                    </li>
                  </ul>
                )}
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
