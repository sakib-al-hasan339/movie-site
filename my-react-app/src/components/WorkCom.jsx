import React from "react";

const WhatWeDidSection = () => {
  const stats = [
    {
      number: "120+",
      label: "Projects Delivered",
    },
    {
      number: "95%",
      label: "Client Satisfaction",
    },
    {
      number: "45+",
      label: "Global Brands",
    },
    {
      number: "8+",
      label: "Years Experience",
    },
  ];

  return (
    <section className="relative py-36 bg-[#020617] text-white overflow-hidden">

      {/* ================= BACKGROUND ================= */}

      {/* Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:80px_80px]" />

      {/* Glow */}
      <div className="absolute top-[-250px] left-[-200px] w-[600px] h-[600px] bg-cyan-500/10 rounded-full blur-[160px]" />

      <div className="absolute bottom-[-300px] right-[-200px] w-[600px] h-[600px] bg-indigo-500/10 rounded-full blur-[160px]" />

      {/* Noise */}
      <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:4px_4px]" />

      {/* ================= CONTENT ================= */}

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">

        {/* HEADER */}
        <div className="text-center max-w-3xl mx-auto mb-24">

          <p className="uppercase tracking-[0.35em] text-cyan-400 text-xs mb-6">
            What We’ve Achieved
          </p>

          <h2 className="text-5xl sm:text-6xl lg:text-8xl font-black leading-[0.9] tracking-[-0.05em]">

            Results
            <span className="block bg-gradient-to-r from-cyan-300 via-indigo-400 to-purple-500 bg-clip-text text-transparent">
              That Matter
            </span>

          </h2>

          <p className="mt-8 text-lg text-gray-400 leading-relaxed">
            We don’t just design websites — we build high-performance digital
            ecosystems that generate real business impact.
          </p>

        </div>

        {/* ================= STATS GRID ================= */}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {stats.map((item, index) => (
            <div
              key={index}
              className="group relative p-10 rounded-[35px] border border-white/10 bg-white/[0.03] backdrop-blur-3xl overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_80px_rgba(0,255,255,0.12)]"
            >

              {/* Glow on hover */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-700 bg-gradient-to-br from-cyan-500/10 via-indigo-500/10 to-purple-500/10" />

              {/* Big background number */}
              <div className="absolute -top-10 -right-6 text-[120px] font-black text-white/[0.04]">
                {item.number}
              </div>

              {/* Number */}
              <h3 className="text-5xl font-black relative">
                {item.number}
              </h3>

              {/* Label */}
              <p className="mt-4 text-gray-400 uppercase tracking-[0.2em] text-xs">
                {item.label}
              </p>

              {/* Bottom line accent */}
              <div className="mt-8 h-[2px] w-0 group-hover:w-full transition-all duration-700 bg-gradient-to-r from-cyan-400 to-indigo-500" />

            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default WhatWeDidSection;