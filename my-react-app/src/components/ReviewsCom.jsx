import React from "react";
import { motion } from "framer-motion";

const ReviewsSection = () => {
  const reviews = [
    {
      name: "Michael Johnson",
      role: "CEO, TechNova",
      image: "https://randomuser.me/api/portraits/men/32.jpg",
      review:
        "They completely transformed our digital presence. The design quality is on another level — premium, fast, and extremely professional.",
    },
    {
      name: "Sarah Williams",
      role: "Founder, Brandly",
      image: "https://randomuser.me/api/portraits/women/44.jpg",
      review:
        "One of the best agencies we’ve worked with. The attention to detail and modern UI feel is absolutely outstanding.",
    },
    {
      name: "David Chen",
      role: "Product Manager, Nexus",
      image: "https://randomuser.me/api/portraits/men/65.jpg",
      review:
        "The experience felt like working with a top Silicon Valley studio. Clean, strategic, and visually stunning results.",
    },
  ];

  return (
    <section className="relative py-40 bg-[#020617] text-white overflow-hidden">

      {/* BACKGROUND */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:90px_90px]" />

      <div className="absolute top-[-300px] left-[-250px] w-[800px] h-[800px] bg-cyan-500/10 blur-[200px]" />
      <div className="absolute bottom-[-300px] right-[-250px] w-[800px] h-[800px] bg-indigo-500/10 blur-[200px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">

        {/* HEADER */}
        <div className="text-center mb-28">

          <p className="uppercase tracking-[0.4em] text-cyan-400 text-xs mb-6">
            Client Feedback
          </p>

          <h2 className="text-5xl sm:text-6xl lg:text-8xl font-black leading-[0.9] tracking-[-0.06em]">
            What Our
            <span className="block bg-gradient-to-r from-cyan-300 via-indigo-400 to-purple-500 bg-clip-text text-transparent">
              Clients Say
            </span>
          </h2>

        </div>

        {/* GRID */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

          {reviews.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 60, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.7, delay: i * 0.15 }}
              viewport={{ once: true }}
              className="group relative p-10 rounded-[40px] border border-white/10 bg-white/[0.03] backdrop-blur-3xl overflow-hidden hover:-translate-y-3 transition duration-500"
            >

              {/* Glow */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-700 bg-gradient-to-br from-cyan-500/10 via-indigo-500/10 to-purple-500/10" />

              {/* Quote */}
              <div className="text-6xl text-white/10 font-black absolute top-6 right-6">
                ”
              </div>

              {/* Review text */}
              <p className="text-gray-300 leading-relaxed text-lg">
                {item.review}
              </p>

              {/* USER INFO */}
              <div className="mt-10 flex items-center gap-4 pt-6 border-t border-white/10">

                {/* IMAGE */}
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-14 h-14 rounded-full object-cover border border-white/20 group-hover:scale-110 transition duration-500"
                />

                <div>

                  <h4 className="text-xl font-bold">
                    {item.name}
                  </h4>

                  <p className="text-sm text-gray-400 tracking-[0.2em] uppercase">
                    {item.role}
                  </p>

                </div>

              </div>

              {/* Bottom glow line */}
              <div className="absolute bottom-0 left-0 h-[2px] w-0 group-hover:w-full transition-all duration-700 bg-gradient-to-r from-cyan-400 to-indigo-500" />

            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default ReviewsSection;