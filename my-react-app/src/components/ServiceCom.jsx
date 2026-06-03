import React from "react";

const ServicesSection = () => {
  const services = [
    {
      number: "01",
      title: "Web Development",
      description:
        "High-performance modern websites and scalable web applications built with cutting-edge technologies.",
      icon: "💻",
    },
    {
      number: "02",
      title: "UI/UX Design",
      description:
        "Premium user experiences with cinematic interfaces, intuitive flows, and luxury visual systems.",
      icon: "🎨",
    },
    {
      number: "03",
      title: "Brand Identity",
      description:
        "Strategic branding systems that elevate your business and create unforgettable digital presence.",
      icon: "🚀",
    },
    {
      number: "04",
      title: "SEO & Marketing",
      description:
        "Data-driven marketing strategies and SEO optimization to maximize online growth and visibility.",
      icon: "📈",
    },
    {
      number: "05",
      title: "Mobile App Design",
      description:
        "Beautiful mobile experiences crafted for performance, usability, and premium interaction.",
      icon: "📱",
    },
    {
      number: "06",
      title: "Creative Strategy",
      description:
        "Innovative digital strategies focused on scaling modern brands in competitive markets.",
      icon: "⚡",
    },
  ];

  return (
    <section className="relative overflow-hidden py-36 bg-[#020617] text-white">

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

        {/* TOP SECTION */}
        <div className="relative flex flex-col lg:flex-row lg:items-end lg:justify-between gap-14 mb-28">

            {/* LEFT SIDE */}
            <div className="relative">

                {/* Floating line accent */}
                <div className="absolute -left-6 top-6 w-[2px] h-24 bg-gradient-to-b from-cyan-400 via-indigo-500 to-transparent opacity-60" />

                {/* Badge */}
                <div className="inline-flex items-center gap-3 px-6 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-3xl shadow-[0_10px_40px_rgba(0,0,0,0.4)] mb-10">

                <div className="relative flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-70"></span>
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-cyan-500"></span>
                </div>

                <p className="uppercase tracking-[0.35em] text-[11px] text-gray-300 font-medium">
                    Signature Services
                </p>

                </div>

                {/* Main Heading */}
                <h2 className="text-5xl sm:text-6xl lg:text-8xl font-black leading-[0.85] tracking-[-0.06em]">

                <span className="block text-white/90">
                    Crafted
                </span>

                <span className="block relative">

                    <span className="bg-gradient-to-r from-cyan-300 via-indigo-400 to-purple-500 bg-clip-text text-transparent">
                    Digital
                    </span>

                    {/* glow */}
                    <span className="absolute inset-0 bg-gradient-to-r from-cyan-500/30 via-indigo-500/30 to-purple-500/30 blur-3xl opacity-40 -z-10" />

                </span>

                <span className="block text-white">
                    Excellence
                </span>

                </h2>

            </div>

            {/* RIGHT SIDE */}
            <div className="relative max-w-xl">

                {/* decorative blur card behind text */}
                <div className="absolute -inset-6 bg-gradient-to-br from-cyan-500/10 via-indigo-500/10 to-purple-500/10 blur-3xl rounded-3xl" />

                <p className="relative text-lg lg:text-xl leading-relaxed text-gray-400 border-l border-white/10 pl-6">

                We design and engineer <span className="text-white font-medium">high-end digital systems</span> for brands that want to stand out, scale fast, and feel premium at every interaction.

                <br /><br />

                Every service is crafted with <span className="text-cyan-300">precision, strategy, and cinematic detail</span>.

                </p>

            </div>

            </div>

        {/* ================= SERVICES GRID ================= */}

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10">

          {services.map((service, index) => (

            <div
              key={index}
              className="group relative overflow-hidden rounded-[40px] border border-white/10 bg-white/[0.04] backdrop-blur-3xl p-8 transition-all duration-500 hover:-translate-y-3 hover:shadow-[0_20px_80px_rgba(0,255,255,0.12)]"
            >

              {/* Hover Glow */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-700 bg-gradient-to-br from-cyan-500/10 via-indigo-500/10 to-purple-500/10" />

              {/* Number */}
              <span className="absolute top-6 right-6 text-7xl font-black text-white/[0.04]">
                {service.number}
              </span>

              {/* Icon */}
              <div className="relative w-20 h-20 rounded-3xl bg-gradient-to-br from-cyan-400 to-indigo-500 flex items-center justify-center text-4xl shadow-2xl mb-8">

                <div className="absolute inset-0 bg-white/20 rounded-3xl blur-xl opacity-40" />

                <span className="relative z-10">
                  {service.icon}
                </span>

              </div>

              {/* Title */}
              <h3 className="text-3xl font-black leading-tight mb-5">
                {service.title}
              </h3>

              {/* Description */}
              <p className="text-gray-400 leading-relaxed">
                {service.description}
              </p>

              {/* Bottom */}
              <div className="mt-10 flex items-center justify-between">

                <p className="text-sm uppercase tracking-[0.2em] text-gray-500">
                  Premium Service
                </p>

                {/* Arrow */}
                <button className="group/button relative overflow-hidden w-14 h-14 rounded-full bg-white text-black flex items-center justify-center transition-all duration-300 hover:scale-110">

                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-5 h-5 transition duration-300 group-hover/button:translate-x-1"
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

                  <div className="absolute inset-0 bg-gradient-to-r from-cyan-300 to-indigo-300 opacity-0 group-hover/button:opacity-100 transition duration-300" />

                </button>

              </div>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
};

export default ServicesSection;