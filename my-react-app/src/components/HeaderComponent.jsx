import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/scrollbar";
import "swiper/css/effect-fade";

import {
  Autoplay,
  Pagination,
  Scrollbar,
  EffectFade,
} from "swiper/modules";

const slides = [
  {
    title: "THE DARK KNIGHT",
    year: "2008",
    desc: "Why so serious? Experience Gotham’s darkest night.",
    image:
      "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?q=80&w=2070&auto=format&fit=crop",
  },
  {
    title: "INTERSTELLAR",
    year: "2014",
    desc: "Journey beyond the stars and across dimensions.",
    image:
      "https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=2070&auto=format&fit=crop",
  },
  {
    title: "INCEPTION",
    year: "2010",
    desc: "Your mind is the scene of the crime.",
    image:
      "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?q=80&w=2070&auto=format&fit=crop",
  },
];

const MovieVerticalSwiper = () => {
  return (
    <div className="h-[800px] bg-black overflow-hidden">

      <Swiper
        direction={"vertical"}
        effect={"fade"}
        speed={1000}
        loop={true}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}

        /* PREMIUM SCROLLBAR */
        scrollbar={{
          hide: false,
          draggable: true,
        }}

        modules={[
          Autoplay,
          Pagination,
          Scrollbar,
          EffectFade,
        ]}
        className="h-full movie-swiper"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <div className="relative h-[800px] w-full overflow-hidden">

              {/* Background */}
              <img
                src={slide.image}
                alt={slide.title}
                className="absolute inset-0 h-full w-full object-cover scale-110"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-black/70"></div>

              {/* Gradient */}
              <div className="absolute inset-0 bg-gradient-to-r from-black via-black/60 to-transparent"></div>

              {/* CONTENT */}
              <div className="relative z-10 flex h-full items-center px-6 md:px-20">

                <div className="max-w-2xl">

                  <p className="mb-4 text-sm tracking-[8px] text-red-500 uppercase">
                    {slide.year}
                  </p>

                  <h1 className="text-5xl md:text-8xl font-black text-white leading-none mb-6">
                    {slide.title}
                  </h1>

                  <p className="text-gray-300 text-lg md:text-xl leading-relaxed mb-8">
                    {slide.desc}
                  </p>

                  <div className="flex flex-wrap gap-4">

                    <button className="px-8 py-4 bg-red-600 hover:bg-red-700 transition-all duration-300 rounded-full text-white font-semibold text-lg">
                      Watch Now
                    </button>

                    <button className="px-8 py-4 border border-white/30 hover:border-white transition-all duration-300 rounded-full text-white font-semibold text-lg backdrop-blur-md">
                      Trailer
                    </button>
                  </div>
                </div>
              </div>

              {/* Bottom Blur */}
              <div className="absolute bottom-0 left-0 h-52 w-full bg-gradient-to-t from-black to-transparent"></div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* CUSTOM PREMIUM SCROLLBAR STYLE */}
      <style>
        {`
          .movie-swiper .swiper-scrollbar {
            right: 20px;
            width: 6px;
            background: rgba(255,255,255,0.08);
            border-radius: 999px;
            backdrop-filter: blur(10px);
          }

          .movie-swiper .swiper-scrollbar-drag {
            background: linear-gradient(
              to bottom,
              #ef4444,
              #dc2626
            );
            border-radius: 999px;
            box-shadow: 0 0 20px rgba(239,68,68,0.7);
          }
        `}
      </style>
    </div>
  );
};

export default MovieVerticalSwiper;