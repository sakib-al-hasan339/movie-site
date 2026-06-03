import React from 'react'
import { motion } from "framer-motion";
function ServicesHeroCom() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-[#020617] text-white flex items-center pt-[40px]" id='serviceHeroComponent'>

      {/* ================= BACKGROUND ================= */}

      {/* Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:70px_70px]" />

      {/* Glow Effects */}
      <div className="absolute top-[-250px] left-[-150px] w-[700px] h-[700px] bg-cyan-500/20 rounded-full blur-[180px]" />

      <div className="absolute bottom-[-300px] right-[-180px] w-[700px] h-[700px] bg-indigo-500/20 rounded-full blur-[180px]" />

      <div className="absolute top-[40%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-[150px]" />

      {/* Noise */}
      <div className="absolute inset-0 opacity-[0.03] mix-blend-soft-light bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:4px_4px]" />

      {/* ================= CONTENT ================= */}

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-28 w-full">

        <div className="grid lg:grid-cols-2 gap-20 items-center">

          {/* ================= LEFT SIDE ================= */}

          <motion.div
            initial={{ opacity: 0, y: 70 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >

            {/* Badge */}
            <div className="inline-flex items-center gap-3 border border-white/10 bg-white/5 backdrop-blur-2xl px-5 py-2 rounded-full mb-8 shadow-2xl">

              <div className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-cyan-500"></span>
              </div>

              <p className="uppercase tracking-[0.25em] text-xs text-gray-300">
                Premium Digital Services
              </p>

            </div>

            {/* Heading */}
            <h1 className="text-5xl sm:text-6xl lg:text-8xl font-black leading-[0.95] tracking-[-0.05em]">

              Powerful
              <span className="block mt-2 bg-gradient-to-r from-cyan-300 via-indigo-400 to-purple-500 bg-clip-text text-transparent">
                Digital
              </span>

              Solutions

            </h1>

            {/* Description */}
            <p className="mt-8 text-lg text-gray-400 leading-relaxed max-w-2xl">
              We craft premium websites, scalable applications, modern branding,
              and high-converting digital experiences designed for ambitious
              brands that want to dominate their industry.
            </p>

            {/* Stats */}
            <div className="mt-14 grid grid-cols-3 gap-6">

              <div className="border border-white/10 bg-white/[0.04] backdrop-blur-3xl rounded-3xl p-6">

                <h2 className="text-4xl font-black bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
                  120+
                </h2>

                <p className="text-gray-400 mt-3 text-sm">
                  Completed Projects
                </p>

              </div>

              <div className="border border-white/10 bg-white/[0.04] backdrop-blur-3xl rounded-3xl p-6">

                <h2 className="text-4xl font-black bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
                  98%
                </h2>

                <p className="text-gray-400 mt-3 text-sm">
                  Client Satisfaction
                </p>

              </div>

              <div className="border border-white/10 bg-white/[0.04] backdrop-blur-3xl rounded-3xl p-6">

                <h2 className="text-4xl font-black bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
                  24/7
                </h2>

                <p className="text-gray-400 mt-3 text-sm">
                  Premium Support
                </p>

              </div>

            </div>

            {/* Buttons */}
            <div className="mt-12 flex flex-col sm:flex-row gap-5">

              <button className="group relative overflow-hidden rounded-full px-8 py-4 bg-white text-black font-semibold transition-all duration-300 hover:scale-105 shadow-2xl">

                <span className="relative z-10 flex items-center gap-3">
                  Explore Services

                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M13 7l5 5m0 0l-5 5m5-5H6"
                    />
                  </svg>

                </span>

                <div className="absolute inset-0 bg-gradient-to-r from-cyan-300 to-indigo-300 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              </button>

              <button className="rounded-full border border-white/10 bg-white/5 backdrop-blur-2xl px-8 py-4 hover:bg-white/10 transition-all duration-300">
                Book Consultation
              </button>

            </div>

          </motion.div>

          {/* ================= RIGHT SIDE ================= */}

          {/* ================= RIGHT SIDE ================= */}

          <motion.div
            animate={{ y: [0, -15, 0] }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="relative flex justify-center"
          >

            {/* Glow */}
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 via-indigo-500/20 to-purple-500/20 blur-3xl rounded-[50px]" />

            {/* MAIN IMAGE CARD */}
            <div className="relative w-full max-w-[650px] rounded-[40px] overflow-hidden border border-white/10 bg-white/[0.04] backdrop-blur-3xl shadow-[0_20px_100px_rgba(0,0,0,0.6)]">

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-[#020617]/20 to-transparent z-10" />

              {/* Image */}
              <img
                src="https://i.ibb.co.com/FkffdxtK/68c3fc9447dd08282fb6614d-e22afc16634dd6ec507c450c4f8ac0e5-image-01.jpg"
                alt="Digital Agency"
                className="w-full h-[700px] object-cover"
              />

              {/* Content */}
              <div className="absolute bottom-0 left-0 z-20 p-10">

                <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full border border-white/10 bg-white/10 backdrop-blur-2xl mb-6">

                  <div className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_20px_rgba(34,211,238,1)]" />

                  <p className="uppercase tracking-[0.25em] text-xs text-white/80">
                    Creative Digital Agency
                  </p>

                </div>

                <h2 className="text-4xl sm:text-5xl font-black leading-[1] tracking-[-0.04em]">

                  Building
                  <span className="block bg-gradient-to-r from-cyan-300 via-indigo-400 to-purple-500 bg-clip-text text-transparent">
                    Next Generation
                  </span>

                  Digital Products

                </h2>

                <p className="mt-6 text-gray-300 max-w-lg leading-relaxed">
                  We create immersive digital experiences, premium branding,
                  modern websites, and scalable applications for visionary brands.
                </p>

              </div>

            </div>

            {/* Floating Glass Card */}
            <div className="absolute -bottom-10 -left-10 border border-white/10 bg-white/10 backdrop-blur-3xl rounded-3xl px-8 py-6 shadow-2xl">

              <p className="text-gray-400 text-sm uppercase tracking-[0.2em]">
                Trusted Worldwide
              </p>

              <h3 className="text-3xl font-black mt-3">
                120+ Global Clients
              </h3>

            </div>

          </motion.div>

        </div>

      </div>

      {/* Bottom Fade */}
      <div className="absolute bottom-0 left-0 w-full h-40 bg-gradient-to-t from-[#020617] to-transparent" />

    </section>
  );
}

export default ServicesHeroCom