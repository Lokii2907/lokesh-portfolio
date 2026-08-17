export default function ContactSection() {
  return (
    <section id="contact" className="py-20 max-w-4xl mx-auto border-t border-synth-purple/20">
      {/* Section Header */}
      <div className="mb-12">
        <span className="text-quantum-cyan text-xs font-mono uppercase tracking-widest">
          // 05. INITIATE CONNECTION
        </span>
        <h2 className="text-3xl md:text-4xl font-bold text-white mt-2">
          Get In Touch
        </h2>
      </div>

      {/* Contact Card */}
      <div className="bg-deep-space/80 border border-synth-purple/40 rounded-lg p-8 hover:border-quantum-cyan transition-all duration-300 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="space-y-4">
          <p className="text-gray-300 max-w-md leading-relaxed text-sm">
            Interested in collaborating on software development, discussing system architecture, or connecting professionally? Reach out directly via email or phone.
          </p>
          
          <div className="flex flex-col gap-2 font-mono text-xs text-quantum-cyan">
            <div className="flex items-center gap-2">
              <span>📍</span>
              <span>Chennai, Tamil Nadu, IN</span>
            </div>
            <div className="flex items-center gap-2">
              <span>📞</span>
              <span>Mobile: +91 9840035506</span>
            </div>
            <div className="flex items-center gap-2">
              <span>✉️</span>
              <a href="mailto:kalailokesh234@gmail.com" className="hover:underline text-quantum-cyan">
                kalailokesh234@gmail.com
              </a>
            </div>
          </div>

          {/* Social Icons */}
          <div className="flex items-center gap-4 pt-2">
            {/* LinkedIn Icon */}
            <a
              href="https://www.linkedin.com/in/lokesh-s-65372b3a3/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded bg-synth-purple/10 border border-synth-purple/40 text-synth-purple hover:text-quantum-cyan hover:border-quantum-cyan transition-all flex items-center gap-2 text-xs font-mono"
              title="LinkedIn Profile"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
              </svg>
              <span>LinkedIn</span>
            </a>

            {/* GitHub Icon */}
            <a
              href="https://github.com/Lokii2907"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded bg-synth-purple/10 border border-synth-purple/40 text-synth-purple hover:text-quantum-cyan hover:border-quantum-cyan transition-all flex items-center gap-2 text-xs font-mono"
              title="GitHub Profile"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235-1.911 1.235-3.221 0-4.609-2.807-5.624-5.479-5.921.43-.372.823-1.102.823-2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
              </svg>
              <span>GitHub</span>
            </a>
          </div>
        </div>

        {/* Action Button */}
        <div className="flex flex-col gap-3 w-full md:w-auto">
          <a
            href="mailto:kalailokesh234@gmail.com"
            className="px-6 py-3 rounded bg-quantum-cyan text-deep-space font-semibold text-center hover:bg-quantum-cyan/80 transition-colors font-mono text-sm"
          >
            Send Email
          </a>
          
          <div className="text-center text-xs text-gray-500 font-mono">
            Terminal shortcut: <span className="text-synth-purple">Alt + T</span>
          </div>
        </div>
      </div>

      {/* Footer Copyright */}
      <div className="mt-20 pt-6 border-t border-gray-900 text-center text-xs text-gray-600 font-mono flex justify-between items-center">
        <span>© {new Date().getFullYear()} Lokesh S. All rights reserved.</span>
        <span>Built with Next.js & Tailwind</span>
      </div>
    </section>
  );
}