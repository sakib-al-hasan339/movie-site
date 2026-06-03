import React, { useEffect, useState } from "react";
import { Play, Star, Clock } from "lucide-react";
import APIaxios from "../../../ServerFor-Movie/src/api/api";


const PremiumMovieCards = () => {

    let [movies,setMovies] = useState([])


  const getMovies = async () => {
    try {
      const res = await APIaxios.get("/movies");
      setMovies(res.data);

      

    } catch (error) {
      console.log("Error fetching movies:", error);
    } 
  };

  useEffect(() => {
    getMovies();
  }, []);
      console.log(movies);


  return (
    <section className="min-h-screen bg-[#050816] px-5 md:px-10 py-24">

      {/* TOP */}
      <div className="flex items-center justify-between mb-14">

        <div>
          <p className="text-red-500 tracking-[6px] uppercase text-sm mb-3">
            Trending Collection
          </p>

          <h1 className="text-white text-4xl md:text-6xl font-black">
            Popular Movies
          </h1>
        </div>

        <button className="hidden md:flex items-center gap-2 px-7 py-4 rounded-full border border-white/10 bg-white/5 backdrop-blur-xl text-white hover:bg-white/10 transition-all duration-300">
          View All
        </button>
      </div>

      {/* MOVIE GRID */}
      
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-8">

       {movies.map((movie) => (
  <div
    key={movie._id}
    className="group relative overflow-hidden rounded-[32px] bg-white/5 border border-white/10 backdrop-blur-xl hover:-translate-y-3 transition-all duration-500"
  >
    {/* IMAGE */}
    <div className="relative h-[520px] overflow-hidden">
      <img
        src={movie.thumbnail}
        alt={movie.title}
        className="w-full h-full object-cover group-hover:scale-110 transition-all duration-700"
      />

      {/* OVERLAY */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>

      {/* PLAY BUTTON */}
      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500">
        <button className="w-20 h-20 rounded-full bg-red-600/90 backdrop-blur-xl flex items-center justify-center shadow-[0_0_40px_rgba(239,68,68,0.7)] hover:scale-110 transition-all duration-300">
          <Play
            className="text-white fill-white ml-1"
            size={30}
          />
        </button>
      </div>

      {/* TOP INFO */}
      <div className="absolute top-5 left-5 flex items-center gap-3">
        <div className="flex items-center gap-1 px-3 py-1 rounded-full bg-black/60 backdrop-blur-xl border border-white/10">
          <Star
            className="text-yellow-400 fill-yellow-400"
            size={14}
          />

          <span className="text-white text-sm font-medium">
            {movie.rating || "N/A"}
          </span>
        </div>

        <div className="px-3 py-1 rounded-full bg-red-600 text-white text-sm font-semibold">
          HD
        </div>
      </div>

      {/* BOTTOM CONTENT */}
      <div className="absolute bottom-0 left-0 w-full p-6">
        <p className="text-gray-300 text-sm mb-2">
          {movie.releaseYear}
        </p>

        <h2 className="text-white text-3xl font-black mb-4">
          {movie.title}
        </h2>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-gray-300">
            <Clock size={16} />

            <span className="text-sm">
              {movie.duration || "Unknown"}
            </span>
          </div>

          <a
            href={movie.videoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2 rounded-full bg-white/10 hover:bg-red-600 text-white text-sm font-semibold transition-all duration-300"
          >
            Watch
          </a>
        </div>
      </div>
    </div>

    {/* GLOW EFFECT */}
    <div className="absolute inset-0 rounded-[32px] border border-white/5 group-hover:border-red-500/30 transition-all duration-500"></div>
  </div>
))}
      </div>
          




    </section>
  );
};

export default PremiumMovieCards;