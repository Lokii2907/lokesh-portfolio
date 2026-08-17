"use client";

import { useEffect, useState } from "react";
import { playSound } from "@/lib/sound";

export default function CustomCursor() {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [isPointer, setIsPointer] = useState(false);
  const [isClicked, setIsClicked] = useState(false);

  useEffect(() => {
    const updateCursor = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });

      // Check if mouse is hovering over a clickable element
      const target = e.target as HTMLElement;
      const clickable = window.getComputedStyle(target).cursor === "pointer" || 
                        target.tagName === "A" || 
                        target.tagName === "BUTTON" ||
                        target.closest("button") !== null ||
                        target.closest("a") !== null;
      
      if (clickable !== isPointer) {
        if (clickable) playSound('hover');
        setIsPointer(clickable);
      }
    };

    const handleMouseDown = () => {
      setIsClicked(true);
      playSound('click');
    };

    const handleMouseUp = () => setIsClicked(false);

    window.addEventListener("mousemove", updateCursor);
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);

    return () => {
      window.removeEventListener("mousemove", updateCursor);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, [isPointer]);

  return (
    <div
      className={`fixed pointer-events-none z-50 transition-transform duration-75 ease-out rounded-full mix-blend-difference ${
        isClicked ? "scale-75 bg-synth-purple" : isPointer ? "scale-150 bg-quantum-cyan" : "scale-100 bg-quantum-cyan"
      }`}
      style={{
        left: `${position.x}px`,
        top: `${position.y}px`,
        width: "16px",
        height: "16px",
        transform: "translate(-50%, -50%)",
        boxShadow: "0 0 15px #00f0ff",
      }}
    />
  );
}