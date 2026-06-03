import React from "react";

const AboutSection = () => {
  return (
    <section className="relative py-36 bg-[#020617] text-white overflow-hidden">

      {/* Background */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:90px_90px]" />

      <div className="absolute top-[-250px] left-[-200px] w-[600px] h-[600px] bg-cyan-500/10 blur-[180px] rounded-full" />
      <div className="absolute bottom-[-250px] right-[-200px] w-[600px] h-[600px] bg-indigo-500/10 blur-[180px] rounded-full" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">

        <div className="grid lg:grid-cols-2 gap-20 items-center">

          {/* LEFT TEXT */}
          <div>

            <p className="uppercase tracking-[0.35em] text-cyan-400 text-xs mb-6">
              About Us
            </p>

            <h2 className="text-5xl sm:text-6xl lg:text-7xl font-black leading-[0.9] tracking-[-0.05em]">
              We Build
              <span className="block bg-gradient-to-r from-cyan-300 via-indigo-400 to-purple-500 bg-clip-text text-transparent">
                Digital Excellence
              </span>
            </h2>

            <p className="mt-10 text-gray-400 text-lg leading-relaxed">
              We are a premium digital agency focused on crafting high-end
              websites, scalable applications, and unforgettable brand
              experiences. Our mission is to turn ideas into powerful digital
              realities with design, strategy, and technology.
            </p>

            <div className="mt-10 flex gap-10">

              <div>
                <h3 className="text-4xl font-black">10+</h3>
                <p className="text-gray-500 text-sm mt-1">Years Experience</p>
              </div>

              <div>
                <h3 className="text-4xl font-black">150+</h3>
                <p className="text-gray-500 text-sm mt-1">Projects</p>
              </div>

            </div>

          </div>

          {/* RIGHT CARD */}
          <div className="relative">

            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-indigo-500/10 to-purple-500/10 blur-3xl rounded-[40px]" />

            <div className="relative border border-white/10 bg-white/[0.03] backdrop-blur-3xl rounded-[40px] p-10">

              <h3 className="text-3xl font-black mb-6">
                Our Philosophy
              </h3>

              <p className="text-gray-400 leading-relaxed">
                Simplicity, performance, and emotional design. We believe great
                digital products should not only look beautiful but also perform
                flawlessly across all devices and users.
              </p>

              <div className="mt-10 h-[2px] w-full bg-gradient-to-r from-cyan-400 to-indigo-500" />

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default AboutSection;