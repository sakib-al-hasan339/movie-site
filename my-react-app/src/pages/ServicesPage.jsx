// import React from "react";
// import { motion } from "framer-motion";

// const ServicesHero = () => {
//   return (
//     <section className="relative min-h-screen overflow-hidden bg-[#020617] text-white flex items-center">

//       {/* ================= BACKGROUND ================= */}

//       {/* Grid */}
//       <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:70px_70px]" />

//       {/* Glow Effects */}
//       <div className="absolute top-[-250px] left-[-150px] w-[700px] h-[700px] bg-cyan-500/20 rounded-full blur-[180px]" />

//       <div className="absolute bottom-[-300px] right-[-180px] w-[700px] h-[700px] bg-indigo-500/20 rounded-full blur-[180px]" />

//       <div className="absolute top-[40%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-[150px]" />

//       {/* Noise */}
//       <div className="absolute inset-0 opacity-[0.03] mix-blend-soft-light bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:4px_4px]" />

//       {/* ================= CONTENT ================= */}

//       <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-28 w-full">

//         <div className="grid lg:grid-cols-2 gap-20 items-center">

//           {/* ================= LEFT SIDE ================= */}

//           <motion.div
//             initial={{ opacity: 0, y: 70 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 1 }}
//           >

//             {/* Badge */}
//             <div className="inline-flex items-center gap-3 border border-white/10 bg-white/5 backdrop-blur-2xl px-5 py-2 rounded-full mb-8 shadow-2xl">

//               <div className="relative flex h-3 w-3">
//                 <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
//                 <span className="relative inline-flex rounded-full h-3 w-3 bg-cyan-500"></span>
//               </div>

//               <p className="uppercase tracking-[0.25em] text-xs text-gray-300">
//                 Premium Digital Services
//               </p>

//             </div>

//             {/* Heading */}
//             <h1 className="text-5xl sm:text-6xl lg:text-8xl font-black leading-[0.95] tracking-[-0.05em]">

//               Powerful
//               <span className="block mt-2 bg-gradient-to-r from-cyan-300 via-indigo-400 to-purple-500 bg-clip-text text-transparent">
//                 Digital
//               </span>

//               Solutions

//             </h1>

//             {/* Description */}
//             <p className="mt-8 text-lg text-gray-400 leading-relaxed max-w-2xl">
//               We craft premium websites, scalable applications, modern branding,
//               and high-converting digital experiences designed for ambitious
//               brands that want to dominate their industry.
//             </p>

//             {/* Stats */}
//             <div className="mt-14 grid grid-cols-3 gap-6">

//               <div className="border border-white/10 bg-white/[0.04] backdrop-blur-3xl rounded-3xl p-6">

//                 <h2 className="text-4xl font-black bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
//                   120+
//                 </h2>

//                 <p className="text-gray-400 mt-3 text-sm">
//                   Completed Projects
//                 </p>

//               </div>

//               <div className="border border-white/10 bg-white/[0.04] backdrop-blur-3xl rounded-3xl p-6">

//                 <h2 className="text-4xl font-black bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
//                   98%
//                 </h2>

//                 <p className="text-gray-400 mt-3 text-sm">
//                   Client Satisfaction
//                 </p>

//               </div>

//               <div className="border border-white/10 bg-white/[0.04] backdrop-blur-3xl rounded-3xl p-6">

//                 <h2 className="text-4xl font-black bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
//                   24/7
//                 </h2>

//                 <p className="text-gray-400 mt-3 text-sm">
//                   Premium Support
//                 </p>

//               </div>

//             </div>

//             {/* Buttons */}
//             <div className="mt-12 flex flex-col sm:flex-row gap-5">

//               <button className="group relative overflow-hidden rounded-full px-8 py-4 bg-white text-black font-semibold transition-all duration-300 hover:scale-105 shadow-2xl">

//                 <span className="relative z-10 flex items-center gap-3">
//                   Explore Services

//                   <svg
//                     xmlns="http://www.w3.org/2000/svg"
//                     className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1"
//                     fill="none"
//                     viewBox="0 0 24 24"
//                     stroke="currentColor"
//                     strokeWidth={2}
//                   >
//                     <path
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                       d="M13 7l5 5m0 0l-5 5m5-5H6"
//                     />
//                   </svg>

//                 </span>

//                 <div className="absolute inset-0 bg-gradient-to-r from-cyan-300 to-indigo-300 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

//               </button>

//               <button className="rounded-full border border-white/10 bg-white/5 backdrop-blur-2xl px-8 py-4 hover:bg-white/10 transition-all duration-300">
//                 Book Consultation
//               </button>

//             </div>

//           </motion.div>

//           {/* ================= RIGHT SIDE ================= */}

//           <motion.div
//             animate={{ y: [0, -15, 0] }}
//             transition={{
//               duration: 5,
//               repeat: Infinity,
//               ease: "easeInOut",
//             }}
//             className="relative"
//           >

//             {/* Glow */}
//             <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 via-indigo-500/20 to-purple-500/20 blur-3xl rounded-[50px]" />

//             {/* Main Card */}
//             <div className="relative border border-white/10 bg-white/[0.05] backdrop-blur-3xl rounded-[40px] p-8 shadow-[0_20px_80px_rgba(0,0,0,0.5)] overflow-hidden">

//               {/* Overlay */}
//               <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent pointer-events-none" />

//               {/* Top */}
//               <div className="flex items-center justify-between mb-10">

//                 <div>
//                   <p className="text-gray-400 text-sm">
//                     Premium Services
//                   </p>

//                   <h2 className="text-4xl font-black mt-2">
//                     What We Do
//                   </h2>
//                 </div>

//                 <div className="w-16 h-16 rounded-3xl bg-gradient-to-br from-cyan-400 to-indigo-500 flex items-center justify-center text-2xl shadow-2xl">
//                   ⚡
//                 </div>

//               </div>

//               {/* Services List */}
//               <div className="space-y-5">

//                 {[
//                   "UI/UX Design",
//                   "Web Development",
//                   "Mobile Applications",
//                   "Brand Identity",
//                   "SEO Optimization",
//                   "Digital Marketing",
//                 ].map((service, index) => (
//                   <div
//                     key={index}
//                     className="group flex items-center justify-between rounded-3xl border border-white/10 bg-[#0f172a] px-6 py-5 hover:border-cyan-400/40 transition-all duration-300"
//                   >

//                     <div className="flex items-center gap-4">

//                       <div className="w-3 h-3 rounded-full bg-cyan-400 shadow-[0_0_20px_rgba(34,211,238,0.8)]" />

//                       <h3 className="text-lg font-semibold">
//                         {service}
//                       </h3>

//                     </div>

//                     <svg
//                       xmlns="http://www.w3.org/2000/svg"
//                       className="w-5 h-5 text-gray-400 group-hover:text-cyan-300 transition"
//                       fill="none"
//                       viewBox="0 0 24 24"
//                       stroke="currentColor"
//                       strokeWidth={2}
//                     >
//                       <path
//                         strokeLinecap="round"
//                         strokeLinejoin="round"
//                         d="M13 7l5 5m0 0l-5 5m5-5H6"
//                       />
//                     </svg>

//                   </div>
//                 ))}

//               </div>

//             </div>

//             {/* Floating Mini Card */}
//             <div className="absolute -bottom-8 -left-8 border border-white/10 bg-white/10 backdrop-blur-2xl rounded-3xl px-6 py-5 shadow-2xl">

//               <p className="text-gray-400 text-sm">
//                 Trusted By Brands
//               </p>

//               <h3 className="text-2xl font-black mt-2">
//                 Worldwide Clients
//               </h3>

//             </div>

//           </motion.div>

//         </div>

//       </div>

//       {/* Bottom Fade */}
//       <div className="absolute bottom-0 left-0 w-full h-40 bg-gradient-to-t from-[#020617] to-transparent" />

//     </section>
//   );
// };

// export default ServicesHero;








import React from 'react'
import ServicesHeroCom from '../components/ServicesHeroCom.jsx';
// import ServicesSectionComponent from '../components/ServicesSectionComponent.jsx';
import ServiceCom from '../components/ServiceCom.jsx';  
function ServicesPage() {
  return (
    <div className=''>
      <ServicesHeroCom />
      {/* <ServicesSectionComponent /> */}
      <ServiceCom />
    </div>
  )
}

export default ServicesPage