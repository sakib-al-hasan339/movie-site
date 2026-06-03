import React from "react";
import { motion } from "framer-motion";

const ServicesSection = () => {
  const services = [
    {
      title: "UI/UX Design",
      description:
        "Luxury user experiences crafted with modern aesthetics, usability, and conversion-focused strategy.",
      icon: "🎨",
    },
    {
      title: "Web Development",
      description:
        "Fast, scalable, and premium web applications built with modern technologies and clean architecture.",
      icon: "💻",
    },
    {
      title: "Mobile App Development",
      description:
        "Beautiful and high-performance mobile applications designed for seamless user interaction.",
      icon: "📱",
    },
    {
      title: "Brand Identity",
      description:
        "Powerful branding systems that help businesses look premium, modern, and unforgettable.",
      icon: "✨",
    },
    {
      title: "SEO Optimization",
      description:
        "Advanced SEO strategies that improve visibility, traffic, and long-term digital growth.",
      icon: "🚀",
    },
    {
      title: "Digital Marketing",
      description:
        "Result-driven marketing campaigns designed to scale brands and maximize engagement.",
      icon: "📈",
    },
  ];

  return (
    <section className="relative py-40 bg-[#020617] text-white overflow-hidden">

      {/* ================= BACKGROUND ================= */}

      {/* Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:80px_80px]" />

      {/* Glow */}
      <div className="absolute top-[-250px] left-[-200px] w-[700px] h-[700px] bg-cyan-500/10 rounded-full blur-[180px]" />

      <div className="absolute bottom-[-300px] right-[-180px] w-[700px] h-[700px] bg-indigo-500/10 rounded-full blur-[180px]" />

      {/* ================= CONTENT ================= */}

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">

        {/* ================= HEADER ================= */}

        <div className="max-w-4xl">

          {/* Badge */}
          <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-2xl mb-8">

            <div className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
            </div>

            <p className="uppercase tracking-[0.25em] text-xs text-gray-300">
              Our Expertise
            </p>

          </div>

          {/* Heading */}
          <h2 className="text-5xl sm:text-6xl lg:text-8xl font-black leading-[0.9] tracking-[-0.05em]">

            Premium
            <span className="block bg-gradient-to-r from-cyan-300 via-indigo-400 to-purple-500 bg-clip-text text-transparent">
              Digital Services
            </span>

          </h2>

          {/* Description */}
          <p className="mt-8 text-lg text-gray-400 leading-relaxed max-w-2xl">
            We provide world-class digital solutions designed to help modern
            brands grow faster, scale globally, and create unforgettable
            experiences.
          </p>

        </div>

        {/* ================= SERVICES GRID ================= */}

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 mt-24">

          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 70 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.7,
                delay: index * 0.1,
              }}
              viewport={{ once: true }}
              className="group relative overflow-hidden rounded-[35px] border border-white/10 bg-white/[0.04] backdrop-blur-3xl p-8 hover:-translate-y-3 transition-all duration-500"
            >

              {/* Glow Hover */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-700 bg-gradient-to-br from-cyan-500/10 via-indigo-500/10 to-purple-500/10" />

              {/* Top */}
              <div className="relative z-10">

                {/* Icon */}
                <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-cyan-400 to-indigo-500 flex items-center justify-center text-4xl shadow-[0_10px_40px_rgba(34,211,238,0.35)]">

                  {service.icon}

                </div>

                {/* Title */}
                <h3 className="mt-8 text-3xl font-black tracking-tight">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="mt-5 text-gray-400 leading-relaxed">
                  {service.description}
                </p>

                {/* Bottom */}
                <div className="mt-10 flex items-center justify-between">

                  <span className="text-sm uppercase tracking-[0.2em] text-gray-500">
                    Premium Service
                  </span>

                  <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all duration-300">

                    →
                  </div>

                </div>

              </div>

              {/* Animated Border */}
              <div className="absolute bottom-0 left-0 h-[2px] w-0 group-hover:w-full transition-all duration-700 bg-gradient-to-r from-cyan-400 via-indigo-400 to-purple-500" />

            </motion.div>
          ))}

        </div>

      </div>

    </section>
  );
};

export default ServicesSection;