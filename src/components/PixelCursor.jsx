import React, { useEffect, useRef, useState } from "react";

/**
 * Pixel art target cursor — 24×24 grid of 3px pixels
 * The outer ring is drawn as discrete square pixels, no SVG circles.
 * A scan column sweeps left→right across the reticle each frame.
 */

// 24×24 pixel grid for the target reticle
// 1 = outer ring pixel, 2 = crosshair pixel, 3 = center dot, 0 = empty
const buildGrid = () => {
  const G = Array.from({ length: 24 }, () => new Array(24).fill(0));

  // ── Outer square ring (pixels along the perimeter of a 20×20 square centred at 12,12) ──
  const ring = [
    // top row  y=2  x=4..19
    ...[...Array(16)].map((_, i) => [2, i + 4]),
    // bottom row y=21 x=4..19
    ...[...Array(16)].map((_, i) => [21, i + 4]),
    // left col x=2 y=4..19  (skip corners already drawn)
    ...[...Array(16)].map((_, i) => [i + 4, 2]),
    // right col x=21 y=4..19
    ...[...Array(16)].map((_, i) => [i + 4, 21]),
    // corner pixels (2-pixel L shapes at each corner)
    [3, 3], [4, 3], [3, 4],           // TL corner extra
    [20, 3], [19, 3], [20, 4],         // TR corner extra
    [3, 20], [4, 20], [3, 19],         // BL corner extra
    [20, 20], [19, 20], [20, 19],      // BR corner extra
  ];
  ring.forEach(([r, c]) => { if (r >= 0 && r < 24 && c >= 0 && c < 24) G[r][c] = 1; });

  // ── Crosshair arms (every 2px gap in center creates the reticle gap) ──
  // Top arm: col 11-12, rows 0-7
  for (let r = 0; r <= 6; r++) { G[r][11] = 2; G[r][12] = 2; }
  // Bottom arm: col 11-12, rows 16-23
  for (let r = 17; r <= 23; r++) { G[r][11] = 2; G[r][12] = 2; }
  // Left arm: row 11-12, cols 0-7
  for (let c = 0; c <= 6; c++) { G[11][c] = 2; G[12][c] = 2; }
  // Right arm: row 11-12, cols 16-23
  for (let c = 17; c <= 23; c++) { G[11][c] = 2; G[12][c] = 2; }

  // ── Center 4×4 dot ──
  for (let r = 10; r <= 13; r++)
    for (let c = 10; c <= 13; c++)
      G[r][c] = 3;

  // ── Inner bright pixel in center ──
  G[11][11] = 4; G[11][12] = 4;
  G[12][11] = 4; G[12][12] = 4;

  return G;
};

const BASE_GRID = buildGrid();
const PIXEL = 3; // px per grid cell
const SIZE = 24 * PIXEL; // 72px canvas

const PixelCursor = () => {
  const cursorCanvas = useRef(null);
  const ringCanvas = useRef(null);
  const trailsRef = useRef([]);
  const pos = useRef({ x: -200, y: -200 });
  const ringPos = useRef({ x: -200, y: -200 });
  const rafRef = useRef(null);
  const scanCol = useRef(0);
  const blinkRef = useRef(0);
  const clickFlash = useRef(0);
  const [isPointer, setIsPointer] = useState(false);

  // Draw the ring canvas each frame
  useEffect(() => {
    const animate = (ts) => {
      // Lerp ring toward cursor
      ringPos.current.x += (pos.current.x - ringPos.current.x) * 0.09;
      ringPos.current.y += (pos.current.y - ringPos.current.y) * 0.09;

      if (ringCanvas.current) {
        ringCanvas.current.style.transform =
          `translate3d(${ringPos.current.x}px,${ringPos.current.y}px,0) translate(-50%,-50%)`;

        // Advance scan column (one col per ~2 frames)
        scanCol.current = Math.floor(ts / 40) % 24;
        blinkRef.current = Math.floor(ts / 300) % 2; // blink every 300ms
        if (clickFlash.current > 0) clickFlash.current--;

        drawRing();
      }

      // Move core instantly
      if (cursorCanvas.current) {
        cursorCanvas.current.style.transform =
          `translate3d(${pos.current.x}px,${pos.current.y}px,0) translate(-50%,-50%)`;
      }

      rafRef.current = requestAnimationFrame(animate);
    };
    rafRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  const drawRing = () => {
    const canvas = ringCanvas.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, SIZE, SIZE);

    const scan = scanCol.current;
    const blink = blinkRef.current;
    const flash = clickFlash.current > 0;

    for (let r = 0; r < 24; r++) {
      for (let c = 0; c < 24; c++) {
        const v = BASE_GRID[r][c];
        if (v === 0) continue;

        const isScan = c === scan || c === (scan + 1) % 24;
        let color;

        if (v === 4) {
          // center bright pixels — always bright, blink fast
          color = blink ? "#dcfce7" : "#4ade80";
        } else if (v === 3) {
          // center dot
          color = flash ? "#86efac" : "#22c55e";
          if (isScan) color = "#a3f0c0";
        } else if (v === 2) {
          // crosshair
          color = isScan ? "#86efac" : (flash ? "#4ade80" : "#1a9a48");
        } else {
          // outer ring
          color = isScan ? "#4ade80" : "#166534";
        }

        ctx.fillStyle = color;
        ctx.fillRect(c * PIXEL, r * PIXEL, PIXEL, PIXEL);
      }
    }

    // Scan column bright overlay (only on ring pixels)
    // already handled above per pixel
  };

  useEffect(() => {
    const move = (e) => {
      pos.current = { x: e.clientX, y: e.clientY };
      trailsRef.current.forEach((el, i) => {
        if (!el) return;
        setTimeout(() => {
          el.style.transform =
            `translate3d(${e.clientX}px,${e.clientY}px,0) translate(-50%,-50%)`;
        }, i * 25);
      });
      const t = e.target;
      setIsPointer(
        window.getComputedStyle(t).cursor === "pointer" ||
        t.tagName === "A" || t.tagName === "BUTTON" ||
        !!t.closest("a,button")
      );
    };
    const down = () => { clickFlash.current = 8; };
    window.addEventListener("mousemove", move);
    window.addEventListener("mousedown", down);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mousedown", down);
    };
  }, []);

  const TRAIL = 8;

  return (
    <>
      <style>{`* { cursor: none !important; }`}</style>

      {/* Lagging ring (pixel art drawn on canvas) */}
      <canvas
        ref={ringCanvas}
        width={SIZE}
        height={SIZE}
        className="fixed top-0 left-0 pointer-events-none z-[9997] will-change-transform"
        style={{
          imageRendering: "pixelated",
          transform: `scale(${isPointer ? 1.2 : 1})`,
          transition: "transform 0.15s",
        }}
      />

      {/* Core: tiny 4×4 pixel crosshair dot (instant follow) */}
      <canvas
        ref={cursorCanvas}
        width={12}
        height={12}
        className="fixed top-0 left-0 pointer-events-none z-[9999] will-change-transform"
        style={{ imageRendering: "pixelated" }}
        ref={(el) => {
          cursorCanvas.current = el;
          if (!el) return;
          const ctx = el.getContext("2d");
          // Draw a simple pixel crosshair: 2px center + 4 arms
          ctx.clearRect(0, 0, 12, 12);
          // Arms
          ctx.fillStyle = "#22c55e";
          ctx.fillRect(5, 0, 2, 4);   // top
          ctx.fillRect(5, 8, 2, 4);   // bottom
          ctx.fillRect(0, 5, 4, 2);   // left
          ctx.fillRect(8, 5, 4, 2);   // right
          // Center
          ctx.fillStyle = "#dcfce7";
          ctx.fillRect(5, 5, 2, 2);
        }}
      />

      {/* Pixel trail */}
      {[...Array(TRAIL)].map((_, i) => {
        const sz = Math.max(2, 6 - i);
        return (
          <div
            key={i}
            ref={(el) => (trailsRef.current[i] = el)}
            className="fixed top-0 left-0 pointer-events-none z-[9996] will-change-transform"
            style={{
              width: sz,
              height: sz,
              imageRendering: "pixelated",
              transform: "translate(-50%,-50%)",
              backgroundColor: i % 2 === 0 ? "#4ade80" : "#22c55e",
              opacity: (1 - i / TRAIL) * 0.55,
              boxShadow: i < 2 ? "0 0 3px #4ade80" : "none",
            }}
          />
        );
      })}
    </>
  );
};
export default PixelCursor;