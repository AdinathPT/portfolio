import React, { useState, useEffect, useRef } from "react";

const AnimatedProgressBar = ({ level, delay = 0 }) => {
  const [width, setWidth] = useState(0);
  const barRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setTimeout(() => setWidth(level), delay);
          }
        });
      },
      { threshold: 0.1 }
    );

    if (barRef.current) observer.observe(barRef.current);
    return () => observer.disconnect();
  }, [level, delay]);

  return (
    <div
      ref={barRef}
      className="h-6 w-full bg-black/10 relative overflow-hidden border border-black group-hover:border-green-500/50 transition-colors"
    >
      <div
        className="h-full bg-black relative transition-all duration-1000 cubic-bezier(0.34, 1.56, 0.64, 1)"
        style={{ width: `${width}%` }}
      >
        <div
          className="absolute inset-0 opacity-20 animate-progress-scan"
          style={{
            backgroundImage:
              "repeating-linear-gradient(45deg, transparent, transparent 5px, #fff 5px, #fff 10px)",
          }}
        />
      </div>
    </div>
  );
};
export default AnimatedProgressBar;
