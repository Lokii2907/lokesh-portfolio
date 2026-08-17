export default function AboutSection() {
  return (
    <section id="about" className="py-20 max-w-4xl mx-auto border-t border-synth-purple/20">
      {/* Section Header */}
      <div className="mb-8">
        <span className="text-quantum-cyan text-xs font-mono uppercase tracking-widest">
          // 01. SYSTEM SPECIFICATIONS
        </span>
        <h2 className="text-3xl md:text-4xl font-bold text-white mt-2">
          About Me
        </h2>
      </div>

      {/* Main Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
        
        {/* Column 1: Slightly Larger Cyber-Styled Photo Frame */}
        <div className="flex flex-col items-center md:items-start">
          <div className="relative group w-56 h-72 md:w-full md:h-96 rounded-lg overflow-hidden border-2 border-synth-purple/60 shadow-xl bg-deep-space flex items-center justify-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img 
              src="/lokesh-photo2.jpeg" 
              alt="Lokesh S." 
              className="w-full h-full object-contain bg-black/40 group-hover:scale-105 transition-transform duration-500"
            />
            {/* Cyber Overlay Tag */}
            <div className="absolute bottom-0 inset-x-0 bg-deep-space/90 border-t border-synth-purple/40 px-3 py-1 text-center font-mono text-[10px] text-quantum-cyan">
              ID: LOKESH_S // 2026
            </div>
          </div>
        </div>

        {/* Column 2 & 3: Narrative & Specs Card */}
        <div className="md:col-span-2 space-y-6">
          {/* Narrative Paragraphs */}
          <div className="space-y-4 text-gray-300 leading-relaxed text-sm md:text-base">
            <p>
              I am a software engineering student at Tagore Engineering College, driven by a deep interest in how low-level architectural principles shape modern digital experiences.
            </p>
            <p>
              My focus spans structured software design—such as implementation of the Command Design Pattern, polymorphism, and operator overloading—to full-stack web platforms and interactive WebGL experiences.
            </p>
            <p>
              When I'm not writing code or exploring advanced computer network protocols, I am constantly expanding my technical repertoire through certification programs in linear algebra, quantum computing foundations, and state-level professional development initiatives.
            </p>
          </div>

          {/* Quick Specs / Meta Card */}
          <div className="bg-deep-space/80 border border-synth-purple/40 rounded-lg p-6 grid grid-cols-2 gap-4 font-mono text-xs">
            <div>
              <span className="text-gray-500 block">LOCATION</span>
              <span className="text-quantum-cyan font-bold">Chennai, Tamil Nadu</span>
            </div>

            <div>
              <span className="text-gray-500 block">INSTITUTION</span>
              <span className="text-white font-bold">Tagore Engineering College</span>
            </div>

            <div>
              <span className="text-gray-500 block">CORE FOCUS</span>
              <span className="text-synth-purple font-bold">Systems Design & WebGL</span>
            </div>

            <div>
              <span className="text-gray-500 block">STATUS</span>
              <span className="text-green-400 font-bold">Building & Innovating</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}