export default function SkillsSection() {
  const skillCategories = [
    {
      title: "Core Architecture & OOP",
      skills: [
        "Object-Oriented Programming",
        "Command Design Pattern",
        "Polymorphism",
        "Operator Overloading",
        "System Scalability",
      ],
    },
    {
      title: "Frontend & 3D Engineering",
      skills: [
        "Next.js / React",
        "TypeScript",
        "Tailwind CSS",
        "React Three Fiber / Three.js",
        "WebGL & Shaders",
      ],
    },
    {
      title: "Systems & Networking",
      skills: [
        "Advanced Computer Networks",
        "Linear Algebra & Quantum Info",
        "Git & CI/CD Pipelines",
        "Linux Environment",
        "API Integration",
      ],
    },
  ];

  return (
    <section className="py-20 max-w-4xl mx-auto border-t border-synth-purple/20">
      {/* Section Header */}
      <div className="mb-12">
        <span className="text-quantum-cyan text-xs font-mono uppercase tracking-widest">
          // 03. TECHNICAL PROFICIENCIES
        </span>
        <h2 className="text-3xl md:text-4xl font-bold text-white mt-2">
          Systems & Competencies
        </h2>
      </div>

      {/* Skills Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {skillCategories.map((category, index) => (
          <div
            key={index}
            className="bg-deep-space/80 border border-synth-purple/40 rounded-lg p-6 hover:border-quantum-cyan transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              <h3 className="text-lg font-bold text-white mb-4 border-b border-gray-800 pb-2 font-mono">
                {category.title}
              </h3>
              <ul className="space-y-2">
                {category.skills.map((skill, i) => (
                  <li key={i} className="text-gray-400 text-sm flex items-center gap-2">
                    <span className="text-quantum-cyan text-xs">›</span> {skill}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}