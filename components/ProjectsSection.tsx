export default function ProjectsSection() {
  const projects = [
    {
      title: "DevPulse",
      category: "Full-Stack Analytics & Platform",
      description: "A comprehensive GitHub analytics platform featuring real-time data snapshots, interactive Recharts visualizations, a contribution activity heatmap, date range filters, and dynamic SVG README badges.",
      techStack: ["React", "Next.js", "Tailwind CSS", "GitHub API", "OAuth"],
      linkText: "Explore Live Demo ->",
      linkUrl: "https://devpulse-phi-six.vercel.app",
    },
    {
      title: "Modular Command Engine",
      category: "Systems Design & Patterns",
      description: "An architectural implementation showcasing the Command Design Pattern to decouple complex business logic from UI execution layers, improving code maintainability and scalability.",
      techStack: ["TypeScript", "Next.js", "Design Patterns"],
      linkText: "View Repository ->",
    },
    {
      title: "WebGL Particle Network",
      category: "Graphics & Rendering",
      description: "A high-performance browser interface utilizing custom particle shaders, React Three Fiber canvas management, and optimized frame loops for immersive visual storytelling.",
      techStack: ["React Three Fiber", "Three.js", "WebGL"],
      linkText: "Explore Demo ->",
    },
    {
      title: "OOP Routing & Protocol Simulator",
      category: "Computer Networks & OOP",
      description: "A programmatic simulation exploring advanced computer network routing principles, leveraging polymorphism, operator overloading, and robust object-oriented hierarchy.",
      techStack: ["TypeScript", "Algorithms", "OOP"],
      linkText: "View Source ->",
    },
  ];

  return (
    <section id="projects" className="py-20 max-w-4xl mx-auto border-t border-synth-purple/20">
      {/* Section Header */}
      <div className="mb-12">
        <span className="text-quantum-cyan text-xs font-mono uppercase tracking-widest">
          // 02. ARCHITECTURAL CASE STUDIES
        </span>
        <h2 className="text-3xl md:text-4xl font-bold text-white mt-2">
          Featured Engineering Projects
        </h2>
      </div>

      {/* Project Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project, index) => (
          <div
            key={index}
            className="bg-deep-space/80 border border-synth-purple/40 rounded-lg p-6 hover:border-quantum-cyan transition-all duration-300 flex flex-col justify-between group"
          >
            <div>
              <span className="text-xs text-synth-purple font-mono block mb-2">
                {project.category}
              </span>
              <h3 className="text-xl font-bold text-white group-hover:text-quantum-cyan transition-colors mb-3">
                {project.title}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-6">
                {project.description}
              </p>
            </div>

            <div>
              {/* Tech Stack Badges */}
              <div className="flex flex-wrap gap-2 mb-6">
                {project.techStack.map((tech, i) => (
                  <span
                    key={i}
                    className="px-2 py-1 text-xs bg-gray-900 border border-gray-800 rounded text-gray-300 font-mono"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Action Link */}
              {project.linkUrl ? (
                <a
                  href={project.linkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-mono text-quantum-cyan hover:underline inline-flex items-center gap-1"
                >
                  {project.linkText}
                </a>
              ) : (
                <span className="text-sm font-mono text-gray-500 inline-flex items-center gap-1">
                  {project.linkText}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}