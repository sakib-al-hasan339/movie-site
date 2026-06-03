import React from "react";
import { motion } from "framer-motion";

const ContactHero = () => {
  return (
    <section className="relative min-h-screen bg-[#020617] text-white overflow-hidden flex items-center pt-[40px]" id="contactHeroComponent">

      {/* ================= BACKGROUND ================= */}

      {/* Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:70px_70px]" />

      {/* Glow Orbs */}
      <div className="absolute top-[-250px] left-[-150px] w-[700px] h-[700px] bg-cyan-500/20 rounded-full blur-[180px]" />

      <div className="absolute bottom-[-300px] right-[-180px] w-[700px] h-[700px] bg-indigo-500/20 rounded-full blur-[180px]" />

      <div className="absolute top-[40%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-[150px]" />

      {/* Noise */}
      <div className="absolute inset-0 opacity-[0.03] mix-blend-soft-light bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:4px_4px]" />

      {/* ================= CONTENT ================= */}

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-28 w-full">

        <div className="grid lg:grid-cols-2 gap-20 items-center">

          {/* ================= LEFT CONTENT ================= */}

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
                Contact Our Agency
              </p>

            </div>

            {/* Heading */}
            <h1 className="text-5xl sm:text-6xl lg:text-8xl font-black leading-[0.95] tracking-[-0.05em]">

              Let’s Build
              <span className="block mt-2 bg-gradient-to-r from-cyan-300 via-indigo-400 to-purple-500 bg-clip-text text-transparent">
                Something
              </span>

              Extraordinary

            </h1>

            {/* Description */}
            <p className="mt-8 text-lg text-gray-400 leading-relaxed max-w-2xl">
              Partner with a premium digital agency focused on creating
              world-class experiences, modern branding, and scalable digital
              products for ambitious businesses.
            </p>

            {/* Contact Info */}
            <div className="mt-14 grid sm:grid-cols-2 gap-6">

              <div className="border border-white/10 bg-white/[0.04] backdrop-blur-3xl rounded-3xl p-6">

                <p className="text-gray-500 text-sm uppercase tracking-[0.2em]">
                  Email Us
                </p>

                <h3 className="mt-3 text-[15px] ">
                  Learnwithsakib339@gmail.com
                </h3>

              </div>

              <div className="border border-white/10 bg-white/[0.04] backdrop-blur-3xl rounded-3xl p-6">

                <p className="text-gray-500 text-sm uppercase tracking-[0.2em]">
                  Call Us
                </p>

                <h3 className="mt-3 text-[15px] ">
                  +880 1234 567 890
                </h3>

              </div>

            </div>

          </motion.div>

          {/* ================= RIGHT SIDE ================= */}

          <motion.div
            animate={{ y: [0, -15, 0] }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="relative"
          >

            {/* Glow */}
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 via-indigo-500/20 to-purple-500/20 blur-3xl rounded-[50px]" />

            {/* Main Card */}
            <div className="relative border border-white/10 bg-white/[0.05] backdrop-blur-3xl rounded-[40px] p-8 shadow-[0_20px_80px_rgba(0,0,0,0.5)] overflow-hidden">

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent pointer-events-none" />

              {/* Header */}
              <div className="flex items-center justify-between mb-10">

                <div>
                  <p className="text-gray-400 text-sm">
                    Start Your Journey
                  </p>

                  <h2 className="text-4xl font-black mt-2">
                    Contact Us
                  </h2>
                </div>

                <div className="w-16 h-16 rounded-3xl bg-gradient-to-br from-cyan-400 to-indigo-500 flex items-center justify-center text-2xl shadow-2xl">
                  ✨
                </div>

              </div>

              {/* Form */}
              <form className="space-y-5">

                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full rounded-2xl bg-[#0f172a] border border-white/10 px-5 py-4 outline-none focus:border-cyan-400 transition"
                />

                <input
                  type="email"
                  placeholder="Your Email"
                  className="w-full rounded-2xl bg-[#0f172a] border border-white/10 px-5 py-4 outline-none focus:border-cyan-400 transition"
                />

                <textarea
                  rows="5"
                  placeholder="Tell us about your project..."
                  className="w-full rounded-2xl bg-[#0f172a] border border-white/10 px-5 py-4 outline-none focus:border-cyan-400 transition resize-none"
                />

                <button
                  type="submit"
                  className="group relative overflow-hidden w-full rounded-2xl py-4 bg-white text-black font-semibold transition-all duration-300 hover:scale-[1.02]"
                >

                  <span className="relative z-10 flex items-center justify-center gap-3">
                    Send Message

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

              </form>

            </div>

            {/* Floating Mini Card */}
            <div className="absolute -bottom-8 -left-8 border border-white/10 bg-white/10 backdrop-blur-2xl rounded-3xl px-6 py-5 shadow-2xl">

              <p className="text-gray-400 text-sm">
                Average Response Time
              </p>

              <h3 className="text-2xl font-black mt-2">
                Under 24 Hours
              </h3>

            </div>

          </motion.div>

        </div>

      </div>

      {/* Bottom Fade */}
      <div className="absolute bottom-0 left-0 w-full h-40 bg-gradient-to-t from-[#020617] to-transparent" />

    </section>
  );
};

export default ContactHero;