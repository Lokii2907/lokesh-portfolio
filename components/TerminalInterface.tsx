"use client";

import { useState, useEffect, useRef } from "react";

export default function TerminalInterface() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [output, setOutput] = useState<string[]>([
    "System initialized.",
    "Type 'help' to see available commands.",
  ]);
  const [showDog, setShowDog] = useState(false);
  
  const inputRef = useRef<HTMLInputElement>(null);

  // Listen for the Alt + T keyboard shortcut
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.altKey && e.key.toLowerCase() === "t") {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      }
    };
    
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Auto-focus the input box when the terminal opens
  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  // Handle the commands typed by the user
  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = input.trim().toLowerCase();
    const newOutput = [...output, `> ${input}`];

    if (cmd === "help") {
      newOutput.push("Available commands:");
      newOutput.push("- skills    : View technical proficiencies");
      newOutput.push("- contact   : Display communication channels");
      newOutput.push("- clear     : Clear terminal history");
    } else if (cmd === "skills") {
      newOutput.push("Frontend Architecture, Object-Oriented Programming, API Integration, Next.js, React Three Fiber.");
    } else if (cmd === "contact") {
      newOutput.push("Lokesh S.");
      newOutput.push("Email: lokesh@example.com");
      newOutput.push("GitHub: @lokesh-s");
    } else if (cmd === "clear") {
      setOutput([]);
      setInput("");
      return;
    } else if (cmd === "run fetch_bhairav") {
      newOutput.push("Executing protocol: fetch_bhairav...");
      newOutput.push("Target acquired.");
      setShowDog(true);
      
      setTimeout(() => {
        setShowDog(false);
      }, 4000);
    } else if (cmd !== "") {
      newOutput.push(`Command not found: ${cmd}. Type 'help' for available commands.`);
    }

    setOutput(newOutput);
    setInput("");
  };

  if (!isOpen) return null;

  return (
    <>
      <div className="fixed bottom-4 left-4 w-[90%] max-w-lg z-50">
        <div className="bg-deep-space border border-synth-purple rounded shadow-2xl overflow-hidden">
          {/* Terminal Header */}
          <div className="bg-gray-900 text-xs px-3 py-2 text-gray-400 flex justify-between border-b border-synth-purple">
            <span>root@portfolio ~</span>
            <span>Press Alt + T to minimize</span>
          </div>
          
          {/* Terminal Body */}
          <div className="p-4 h-64 overflow-y-auto text-quantum-cyan text-sm flex flex-col gap-1">
            {output.map((line, i) => (
              <div key={i}>{line}</div>
            ))}
            
            <form onSubmit={handleCommand} className="flex mt-2">
              <span className="mr-2 text-synth-purple">&gt;</span>
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="bg-transparent outline-none flex-1 text-quantum-cyan"
                spellCheck="false"
                autoComplete="off"
              />
            </form>
          </div>
        </div>
      </div>

      {/* The Secret Easter Egg Animation */}
      {showDog && (
        <div className="fixed bottom-20 right-[-100px] z-50 text-6xl animate-[run_4s_linear_forwards]">
          🐕
          <style>{`
            @keyframes run {
              0% { transform: translateX(0); }
              100% { transform: translateX(-120vw); }
            }
          `}</style>
        </div>
      )}
    </>
  );
}