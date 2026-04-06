import React, { useEffect, useRef, useState } from "react";
const GlitchText = ({ text, interval = 3000, trigger = "loop", delay = 0 }) => {
  const [displayText, setDisplayText] = useState(
    trigger === "scroll" ? "" : text
  );
  const [isHovered, setIsHovered] = useState(false);
  const [hasScrolledIn, setHasScrolledIn] = useState(false);
  const elementRef = useRef(null);

  useEffect(() => {
    if (trigger !== "scroll") return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setHasScrolledIn(true);
          }
        });
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) observer.observe(elementRef.current);
    return () => observer.disconnect();
  }, [trigger]);

  useEffect(() => {
    const shouldGlitch =
      trigger === "loop" ||
      (trigger === "hover" && isHovered) ||
      (trigger === "scroll" && hasScrolledIn);

    if (!shouldGlitch) return;

    const startDelay = trigger === "scroll" ? delay : 0;

    let timer;
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ1234567890@#$%&";

    const runGlitch = () => {
      let iterations = 0;
      const intervalId = setInterval(() => {
        setDisplayText((prev) =>
          text
            .split("")
            .map((char, index) => {
              if (index < iterations) return text[index];
              return chars[Math.floor(Math.random() * chars.length)];
            })
            .join("")
        );
        iterations += 1 / 2;
        if (iterations >= text.length) clearInterval(intervalId);
      }, 30);
    };

    const timeoutId = setTimeout(() => {
      if (trigger === "loop") {
        timer = setInterval(runGlitch, interval);
      } else {
        runGlitch();
      }
    }, startDelay);

    return () => {
      clearTimeout(timeoutId);
      clearInterval(timer);
    };
  }, [text, interval, trigger, isHovered, hasScrolledIn, delay]);

  const content =
    trigger === "scroll" && !hasScrolledIn ? (
      <span className="opacity-0">{text}</span>
    ) : (
      displayText
    );

  return (
    <span
      ref={elementRef}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="inline-block"
    >
      {content}
    </span>
  );
};

export default GlitchText;
