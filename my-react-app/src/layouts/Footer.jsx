import React from "react";

import {
  Play,
  Send,
} from "lucide-react";

import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaYoutube,
} from "react-icons/fa";

const MovieFooter = () => {
  return (
    <footer className="relative bg-[#020617] overflow-hidden border-t border-white/10">

      {/* TOP LINE */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-red-500 to-transparent"></div>

      {/* RED GLOW */}
      <div className="absolute top-[-120px] left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-red-600/10 blur-[140px] rounded-full"></div>

      <div className="relative z-10 px-6 md:px-12 lg:px-20 pt-20 pb-10">

        {/* ================= TOP SECTION ================= */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-14 pb-16 border-b border-white/10">

          {/* BRAND */}
          <div className="xl:col-span-2">

            {/* LOGO */}
            <div className="flex items-center gap-4 mb-8">

              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-red-500 via-red-600 to-red-700 flex items-center justify-center shadow-[0_0_40px_rgba(239,68,68,0.55)]">

                <Play
                  className="text-white fill-white ml-1"
                  size={24}
                />
              </div>

              <div>
                <h1 className="text-white text-3xl font-black tracking-wider">
                  CINEMAX
                </h1>

                <p className="text-gray-400 text-xs tracking-[5px] uppercase">
                  Premium Streaming
                </p>
              </div>
            </div>

            {/* DESCRIPTION */}
            <p className="text-gray-400 leading-relaxed text-[15px] max-w-md mb-8">
              Experience unlimited movies, TV shows, anime,
              and exclusive entertainment in one cinematic
              streaming platform. Watch anytime, anywhere.
            </p>

            {/* SOCIAL ICONS */}
            <div className="flex items-center gap-4">

              <button className="w-12 h-12 rounded-full border border-white/10 bg-white/5 backdrop-blur-xl flex items-center justify-center text-gray-300 hover:text-white hover:bg-red-600 hover:border-red-600 transition-all duration-300 hover:scale-110">
                <FaFacebookF size={17} />
              </button>

              <button className="w-12 h-12 rounded-full border border-white/10 bg-white/5 backdrop-blur-xl flex items-center justify-center text-gray-300 hover:text-white hover:bg-red-600 hover:border-red-600 transition-all duration-300 hover:scale-110">
                <FaInstagram size={18} />
              </button>

              <button className="w-12 h-12 rounded-full border border-white/10 bg-white/5 backdrop-blur-xl flex items-center justify-center text-gray-300 hover:text-white hover:bg-red-600 hover:border-red-600 transition-all duration-300 hover:scale-110">
                <FaTwitter size={18} />
              </button>

              <button className="w-12 h-12 rounded-full border border-white/10 bg-white/5 backdrop-blur-xl flex items-center justify-center text-gray-300 hover:text-white hover:bg-red-600 hover:border-red-600 transition-all duration-300 hover:scale-110">
                <FaYoutube size={18} />
              </button>
            </div>
          </div>

          {/* NAVIGATION */}
          <div>
            <h2 className="text-white text-lg font-bold mb-7">
              Navigation
            </h2>

            <ul className="space-y-4">
              {[
                "Home",
                "Movies",
                "TV Series",
                "Trending",
                "My List",
              ].map((item, index) => (
                <li
                  key={index}
                  className="text-gray-400 hover:text-white transition-all duration-300 cursor-pointer w-fit"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* COMPANY */}
          <div>
            <h2 className="text-white text-lg font-bold mb-7">
              Company
            </h2>

            <ul className="space-y-4">
              {[
                "About Us",
                "Careers",
                "Pricing",
                "Support",
                "Contact",
              ].map((item, index) => (
                <li
                  key={index}
                  className="text-gray-400 hover:text-white transition-all duration-300 cursor-pointer w-fit"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* NEWSLETTER */}
          <div>
            <h2 className="text-white text-lg font-bold mb-7">
              Newsletter
            </h2>

            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Get updates about latest movies and exclusive releases.
            </p>

            {/* INPUT */}
            <div className="relative">

              <input
                type="email"
                placeholder="Enter your email"
                className="w-full h-14 rounded-2xl bg-white/5 border border-white/10 pl-5 pr-14 text-white placeholder:text-gray-500 outline-none backdrop-blur-xl focus:border-red-500 transition-all duration-300"
              />

              <button className="absolute top-1/2 right-2 -translate-y-1/2 w-10 h-10 rounded-xl bg-red-600 hover:bg-red-700 flex items-center justify-center transition-all duration-300">

                <Send
                  className="text-white"
                  size={18}
                />
              </button>
            </div>
          </div>
        </div>

        {/* ================= BOTTOM ================= */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-5 pt-8">

          <p className="text-gray-500 text-sm text-center md:text-left">
            © 2026 CINEMAX. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-6">

            {[
              "Privacy Policy",
              "Terms of Service",
              "Cookies",
              "Security",
            ].map((item, index) => (
              <button
                key={index}
                className="text-gray-500 hover:text-white text-sm transition-all duration-300"
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default MovieFooter;