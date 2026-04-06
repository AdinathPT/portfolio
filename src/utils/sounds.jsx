import { useRef, useCallback } from "react";
export const useSound = (enabled) => {
  const audioContext = useRef(null);

  const playSound = useCallback(
    (type) => {
      if (!enabled) return;
      if (!audioContext.current)
        audioContext.current = new (window.AudioContext ||
          window.webkitAudioContext)();

      const ctx = audioContext.current;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      const now = ctx.currentTime;
      // Browser Autoplay Policy fix:
      // If context is suspended (because no user interaction yet), try to resume
      if (ctx.state === "suspended") {
        ctx.resume().catch((e) => console.log("Audio resume failed:", e));
      }
      if (type === "hover") {
        osc.type = "sine";
        osc.frequency.setValueAtTime(400, now);
        osc.frequency.exponentialRampToValueAtTime(600, now + 0.05);
        gain.gain.setValueAtTime(0.02, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
        osc.start(now);
        osc.stop(now + 0.05);
      } else if (type === "click") {
        osc.type = "square";
        osc.frequency.setValueAtTime(200, now);
        osc.frequency.exponentialRampToValueAtTime(50, now + 0.1);
        gain.gain.setValueAtTime(0.05, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
        osc.start(now);
        osc.stop(now + 0.1);
      } else if (type === "type") {
        osc.type = "triangle";
        osc.frequency.setValueAtTime(800, now);
        gain.gain.setValueAtTime(0.01, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.03);
        osc.start(now);
        osc.stop(now + 0.03);
      } else if (type === "boot") {
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(100, now);
        osc.frequency.exponentialRampToValueAtTime(800, now + 0.5);
        gain.gain.setValueAtTime(0.1, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.5);
        osc.start(now);
        osc.stop(now + 0.5);
      } else if (type === "linkhover") {
        // THE NEW SOUND: Retro "Ui Tick"
        osc.type = "square"; // Gives it the 8-bit "buzzy" feel

        // Start high and drop quickly (like a classic menu cursor)
        osc.frequency.setValueAtTime(1000, now);
        osc.frequency.exponentialRampToValueAtTime(400, now + 0.05);

        // Very short duration (50ms) so it doesn't get annoying
        gain.gain.setValueAtTime(0.03, now); // Keep volume low (3%)
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);

        osc.start(now);
        osc.stop(now + 0.05);
      } else if (type === "progresshover") {
        // THE NEW SOUND: "Capacitor Charge"
        osc.type = "sine"; // Smooth, sci-fi texture

        // Pitch rises from low (220Hz) to high (600Hz)
        // Mimics the feeling of a gauge filling up
        osc.frequency.setValueAtTime(220, now);
        osc.frequency.linearRampToValueAtTime(600, now + 0.12);

        // Gentle Volume Swell
        gain.gain.setValueAtTime(0.01, now); // Start quiet
        gain.gain.linearRampToValueAtTime(0.05, now + 0.05); // Peak volume
        gain.gain.linearRampToValueAtTime(0.001, now + 0.12); // Fade out

        osc.start(now);
        osc.stop(now + 0.12);
      }

      osc.connect(gain);
      gain.connect(ctx.destination);
    },
    [enabled]
  );

  return { playSound };
};
