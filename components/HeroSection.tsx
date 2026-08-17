export default function HeroSection() {
  return (
    <section className="min-h-[75vh] flex flex-col justify-center items-start max-w-4xl mx-auto pt-20">
      {/* Live Status Badge */}
      <div className="flex items-center gap-2 px-3 py-1 rounded border border-quantum-cyan/30 bg-quantum-cyan/10 text-quantum-cyan text-xs mb-6 font-mono">
        <span className="w-2 h-2 rounded-full bg-quantum-cyan animate-pulse"></span>
        SYSTEM ONLINE // CHENNAI, IN
      </div>

      {/* Main Headline */}
      <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white mb-4">
        Hi, I'm <span className="text-quantum-cyan">Lokesh S.</span>
      </h1>

      {/* Role Title */}
      <p className="text-xl md:text-2xl text-gray-300 mb-6 font-mono">
        Software Engineer & Systems Developer
      </p>

      {/* Punchy 2-3 Line Bio */}
      <p className="text-gray-400 max-w-2xl mb-8 leading-relaxed text-base md:text-lg">
        Software engineering student and systems developer based in Chennai.
        Specializing in object-oriented architecture, advanced computer networks, and building immersive 3D web applications.
      </p>

      {/* Action Buttons & Terminal Hint */}
      <div className="flex flex-wrap gap-4 items-center">
        <a
          href="#about"
          className="px-6 py-3 rounded bg-quantum-cyan text-deep-space font-semibold hover:bg-quantum-cyan/80 transition-colors font-mono text-sm"
        >
          Explore Profile ↓
        </a>
        
        <div className="px-4 py-3 rounded border border-synth-purple text-synth-purple font-medium bg-synth-purple/10 flex items-center gap-2 text-sm font-mono">
          <span>Quick command:</span>
          <kbd className="px-2 py-0.5 text-xs bg-synth-purple/20 border border-synth-purple/40 rounded text-white font-mono">Alt + T</kbd>
        </div>
      </div>
    </section>
  );
}