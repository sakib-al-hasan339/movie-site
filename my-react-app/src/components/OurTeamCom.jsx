import React from "react";
import { motion } from "framer-motion";

const TeamSection = () => {
  const team = [
    {
      name: "Alex Carter",
      role: "Creative Director",
      img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=800",
    },
    {
      name: "Sophia Lee",
      role: "UI/UX Architect",
      img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=800",
    },
    {
      name: "Daniel Smith",
      role: "Lead Engineer",
      img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=800",
    },
    {
      name: "Emma Wilson",
      role: "Brand Strategist",
      img: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=800",
    },
  ];

  return (
    <section className="relative py-40 bg-[#020617] text-white overflow-hidden">

      {/* Luxury background */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:100px_100px]" />

      <div className="absolute top-[-300px] left-[-200px] w-[800px] h-[800px] bg-cyan-500/10 blur-[200px]" />
      <div className="absolute bottom-[-300px] right-[-200px] w-[800px] h-[800px] bg-indigo-500/10 blur-[200px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">

        {/* HEADER */}
        <div className="text-center mb-28">

          <p className="uppercase tracking-[0.4em] text-cyan-400 text-xs mb-6">
            The People Behind Magic
          </p>

          <h2 className="text-6xl sm:text-7xl lg:text-8xl font-black leading-[0.9] tracking-[-0.06em]">
            Meet Our
            <span className="block bg-gradient-to-r from-cyan-300 via-indigo-400 to-purple-500 bg-clip-text text-transparent">
              Creative Force
            </span>
          </h2>

        </div>

        {/* GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">

          {team.map((member, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 60, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.7, delay: i * 0.15 }}
              viewport={{ once: true }}
              className="group relative rounded-[40px] overflow-hidden border border-white/10 bg-white/[0.03] backdrop-blur-3xl hover:-translate-y-3 transition duration-500"
            >

              {/* IMAGE */}
              <div className="relative h-[380px] overflow-hidden">

                <img
                  src={member.img}
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
                />

                {/* Cinematic overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

                {/* glow border */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition bg-gradient-to-br from-cyan-500/10 via-indigo-500/10 to-purple-500/10" />

              </div>

              {/* TEXT */}
              <div className="absolute bottom-0 p-6 w-full">

                <h3 className="text-2xl font-black tracking-tight">
                  {member.name}
                </h3>

                <p className="text-gray-400 text-sm mt-1 tracking-[0.2em] uppercase">
                  {member.role}
                </p>

                {/* premium underline */}
                <div className="mt-4 h-[2px] w-0 group-hover:w-full transition-all duration-700 bg-gradient-to-r from-cyan-400 to-indigo-500" />

              </div>

            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default TeamSection;