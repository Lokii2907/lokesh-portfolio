"use client";

import { useState } from "react";

export default function CertificatesSection() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const certifications = [
    {
      title: "Data Science and AI (8-Week Course)",
      issuer: "IIT Madras (Centre for Outreach and Digital Education)",
      description: "Rigorous 8-week certification covering foundational data science and artificial intelligence methodologies.",
      image: "/IIT DS&AI.png",
    },
    {
      title: "Professional Software/Services Internship",
      issuer: "Finecons Limited, Chennai",
      description: "Successfully completed a structured professional internship demonstrating high productivity, reliability, and technical aptitude.",
      image: "/Finecons.png",
    },
    {
      title: "TRC Intern Program",
      issuer: "Armtech Computer & Service Private Limited",
      description: "Completed an intensive internship program showcasing strong comprehension capacity, quick learning, and professional execution.",
      image: "/ARM TECH.png",
    },
    {
      title: "Robotics Super League (RSL) Winner",
      issuer: "B.S. Abdur Rahman Crescent Institute of Science & Technology",
      description: "Awarded winner status at the regional Robotics Super League, demonstrating applied engineering and technical problem-solving.",
      image: "/RSL Winner.png",
    },
  ];

  return (
    <section className="py-20 max-w-4xl mx-auto border-t border-synth-purple/20">
      {/* Section Header */}
      <div className="mb-12">
        <span className="text-quantum-cyan text-xs font-mono uppercase tracking-widest">
          // 04. CERTIFICATIONS & CREDENTIALS
        </span>
        <h2 className="text-3xl md:text-4xl font-bold text-white mt-2">
          Certificates & Academic Training
        </h2>
        <p className="text-gray-400 text-sm mt-2">
          Click any certificate card to view the official document in full screen.
        </p>
      </div>

      {/* Certifications Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {certifications.map((cert, index) => (
          <div
            key={index}
            onClick={() => setSelectedImage(cert.image)}
            className="bg-deep-space/80 border border-synth-purple/40 rounded-lg p-6 hover:border-quantum-cyan transition-all duration-300 flex flex-col justify-between cursor-pointer group"
          >
            <div>
              <span className="text-xs text-synth-purple font-mono block mb-2">
                {cert.issuer}
              </span>
              <h3 className="text-xl font-bold text-white mb-3 group-hover:text-quantum-cyan transition-colors">
                {cert.title}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-4">
                {cert.description}
              </p>
            </div>

            <div className="text-xs font-mono text-quantum-cyan flex items-center gap-1 mt-2">
              <span>[ Click to view document ]</span>
            </div>
          </div>
        ))}
      </div>

      {/* Full-Screen Modal Viewer */}
      {selectedImage && (
        <div 
          onClick={() => setSelectedImage(null)}
          className="fixed inset-0 z-50 bg-black/95 flex flex-col items-center justify-center p-4 cursor-pointer"
        >
          <div className="mb-4 text-center">
            <span className="text-white text-xs font-mono bg-gray-800 px-3 py-1.5 rounded border border-gray-700">
              Click anywhere to close full screen
            </span>
          </div>
          
          <div className="relative max-w-3xl w-full max-h-[85vh] flex items-center justify-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img 
              src={selectedImage} 
              alt="Certificate Full View" 
              className="max-h-[80vh] max-w-full object-contain rounded border border-quantum-cyan/50 shadow-2xl"
            />
          </div>
        </div>
      )}
    </section>
  );
}