import React, { useState } from "react";
import {
  Search,
  Bell,
  Menu,
  X,
  Play,
} from "lucide-react";

const MovieNavbar = () => {
  const [mobileMenu, setMobileMenu] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full z-50">
      {/* BACKDROP */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-2xl border-b border-white/10"></div>

      {/* NAVBAR */}
      <nav className="relative flex items-center justify-between gap-4 px-4 sm:px-6 lg:px-10 py-4">

        {/* ================= LEFT ================= */}
        <div className="flex items-center gap-4 lg:gap-10">

          {/* LOGO */}
          <div className="flex items-center gap-3 cursor-pointer group shrink-0">

            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-gradient-to-br from-red-500 via-red-600 to-red-700 flex items-center justify-center shadow-[0_0_30px_rgba(239,68,68,0.6)] group-hover:scale-110 transition-all duration-300">

              <Play
                className="text-white fill-white ml-[2px]"
                size={18}
              />
            </div>

            <div>
              <h1 className="text-white text-lg sm:text-2xl font-black tracking-wider">
                Moviewala
              </h1>

              <p className="hidden sm:block text-gray-400 text-[10px] tracking-[4px] uppercase">
                Premium Streaming
              </p>
            </div>
          </div>

          {/* DESKTOP MENU */}
          <ul className="hidden xl:flex items-center gap-8">
            {["Home", "Movies", "Series", "Trending", "My List"].map(
              (item, index) => (
                <li
                  key={index}
                  className="relative text-gray-300 hover:text-white transition-all duration-300 cursor-pointer text-[15px] font-medium group"
                >
                  {item}

                  <span className="absolute left-0 -bottom-2 h-[2px] w-0 bg-red-500 transition-all duration-300 group-hover:w-full"></span>
                </li>
              )
            )}
          </ul>
        </div>

        {/* ================= RIGHT ================= */}
        <div className="hidden lg:flex items-center gap-3 flex-1 justify-end">

          {/* SEARCH BOX */}
          <div className="relative w-full max-w-[700px]">

            <input
              type="text"
              placeholder="Search movies, series, anime..."
              className="w-full h-12 xl:h-14 rounded-full bg-white/5 border border-white/10 pl-14 pr-5 text-white placeholder:text-gray-400 outline-none backdrop-blur-xl focus:border-red-500 transition-all duration-300 text-sm xl:text-base"
            />

            <Search
              className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400"
              size={20}
            />
          </div>

          {/* NOTIFICATION */}
          <button className="relative flex items-center justify-center min-w-[48px] h-12 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 text-white transition-all duration-300 backdrop-blur-xl">

            <Bell size={18} />

            <span className="absolute top-3 right-3 w-2 h-2 rounded-full bg-red-500"></span>
          </button>

          {/* LOGIN */}
          <button className="h-12 px-6 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 text-white font-semibold transition-all duration-300 backdrop-blur-xl whitespace-nowrap">
            Login
          </button>

          {/* JOIN BUTTON */}
          <button className="relative overflow-hidden h-12 px-7 rounded-full bg-gradient-to-r from-red-600 to-red-700 text-white font-semibold transition-all duration-300 hover:scale-105 shadow-[0_0_25px_rgba(239,68,68,0.45)] whitespace-nowrap">

            <span className="relative z-10">
              Join Now
            </span>

            <div className="absolute inset-0 bg-white/10 opacity-0 hover:opacity-100 transition-all duration-300"></div>
          </button>
        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          onClick={() => setMobileMenu(!mobileMenu)}
          className="lg:hidden flex items-center justify-center w-11 h-11 rounded-full border border-white/10 bg-white/5 text-white backdrop-blur-xl shrink-0"
        >
          {mobileMenu ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {/* ================= MOBILE MENU ================= */}
      <div
        className={`lg:hidden absolute top-full left-0 w-full transition-all duration-500 overflow-hidden ${
          mobileMenu
            ? "max-h-screen opacity-100"
            : "max-h-0 opacity-0"
        }`}
      >
        <div className="mx-4 mb-4 rounded-3xl border border-white/10 bg-black/90 backdrop-blur-2xl p-5">

          {/* MOBILE SEARCH */}
          <div className="relative mb-8">

            <input
              type="text"
              placeholder="Search movies..."
              className="w-full h-12 rounded-full bg-white/5 border border-white/10 pl-14 pr-5 text-white placeholder:text-gray-400 outline-none"
            />

            <Search
              className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400"
              size={18}
            />
          </div>

          {/* MENU ITEMS */}
          <ul className="flex flex-col gap-5">
            {["Home", "Movies", "Series", "Trending", "My List"].map(
              (item, index) => (
                <li
                  key={index}
                  className="text-gray-300 hover:text-white transition-all duration-300 text-lg font-medium cursor-pointer"
                >
                  {item}
                </li>
              )
            )}
          </ul>

          {/* MOBILE BUTTONS */}
          <div className="flex flex-col sm:flex-row gap-4 mt-8">

            <button className="flex-1 py-4 rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 transition-all duration-300 text-white font-semibold">
              Login
            </button>

            <button className="flex-1 py-4 rounded-2xl bg-gradient-to-r from-red-600 to-red-700 hover:scale-[1.02] transition-all duration-300 text-white font-semibold shadow-[0_0_25px_rgba(239,68,68,0.45)]">
              Join Now
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default MovieNavbar;