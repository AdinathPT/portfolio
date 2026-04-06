import React, { useEffect, useState } from "react";
const ParallaxBackground = () => {
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMove = (e) => {
      setOffset({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20,
      });
    };
    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden opacity-20">
      {/* Grid Floor */}
      <div
        className="absolute inset-[-50%] w-[200%] h-[200%] opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(rgba(34, 197, 94, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(34, 197, 94, 0.1) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
          transform: `perspective(500px) rotateX(60deg) translate(${offset.x}px, ${offset.y}px)`,
        }}
      />

      {/* Floating Shapes */}
      <div
        className="absolute top-1/4 left-1/4 w-32 h-32 border border-green-500/30 animate-spin-slow"
        style={{
          transform: `translate(${offset.x * -1.5}px, ${offset.y * -1.5}px)`,
        }}
      ></div>
      <div
        className="absolute top-3/4 right-1/4 w-0 h-0 border-l-[50px] border-l-transparent border-r-[50px] border-r-transparent border-b-[100px] border-b-green-500/20 animate-bounce-slow"
        style={{ transform: `translate(${offset.x}px, ${offset.y}px)` }}
      ></div>
      <div
        className="absolute bottom-10 left-10 w-48 h-48 border border-dashed border-green-500/20 rounded-full animate-spin-reverse-slow"
        style={{ transform: `translate(${offset.x * 2}px, ${offset.y * 2}px)` }}
      ></div>
    </div>
  );
};
export default ParallaxBackground;
