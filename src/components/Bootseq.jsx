import { useState, useEffect, useRef, useCallback } from "react";
import { useSound } from "../utils/sounds";

// --- 2. THE BOOT COMPONENT ---
const BootSequence = ({ onComplete }) => {
  const [lines, setLines] = useState([]);
  const { playSound } = useSound(true); // Initialize sound hook
  const timeoutsRef = useRef([]);

  const bootText = [
    "INITIALIZING BIOS...",
    "CHECKING MEMORY... 64GB OK",
    "LOADING KERNEL... SUCCESS",
    "MOUNTING FILE SYSTEM... /USR/BIN/PORTFOLIO",
    "ESTABLISHING SECURE CONNECTION...",
    "ACCESS GRANTED.",
    "WELCOME, USER.",
  ];

  useEffect(() => {
    let delay = 0;

    bootText.forEach((line, index) => {
      // Randomize typing speed
      delay += Math.random() * 300 + 100;

      const timeoutId = setTimeout(() => {
        setLines((prev) => [...prev, line]);

        // PLAY TYPING SOUND
        playSound("type");

        // CHECK IF DONE
        if (index === bootText.length - 1) {
          // PLAY BOOT SUCCESS SOUND
          // Small delay to let the last text sound finish
          setTimeout(() => playSound("boot"), 1000);

          const finishTimeout = setTimeout(onComplete, 1000);
          timeoutsRef.current.push(finishTimeout);
        }
      }, delay);

      timeoutsRef.current.push(timeoutId);
    });

    return () => {
      timeoutsRef.current.forEach(clearTimeout);
    };
  }, [playSound, onComplete]);

  return (
    <div className="fixed inset-0 bg-black z-[10000] flex items-center justify-center font-mono text-green-500 p-8 cursor-wait">
      <div className="w-full max-w-lg">
        {lines.map((line, i) => (
          <div
            style={{ fontFamily: '"Pixelify Sans", monospace' }}
            key={i}
            className="mb-2 text-sm md:text-base animate-pulse"
          >
            <span className="mr-2 opacity-50">
              [{new Date().toLocaleTimeString()}]
            </span>
            {line}
          </div>
        ))}
        <div className="w-4 h-6 bg-green-500 animate-ping mt-4" />
      </div>
    </div>
  );
};

export default BootSequence;
