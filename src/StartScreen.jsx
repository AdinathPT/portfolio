const StartScreen = ({ setStarted }) => {
  return (
    <div className="h-screen w-screen bg-black flex flex-col items-center justify-center relative overflow-hidden font-mono selection:bg-green-500 selection:text-black">
      {/* CRT Scanline Effect Overlay */}
      <div className="absolute inset-0 z-10 pointer-events-none bg-[linear-gradient(to_bottom,rgba(0,0,0,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_4px,3px_100%] opacity-20" />

      {/* Vignette (Dark corners) */}
      <div className="absolute inset-0 z-20 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_50%,rgba(0,0,0,0.6)_100%)]" />

      <div className="z-30 flex flex-col items-center gap-8 p-4">
        {/* Header Text */}
        <div
          style={{ fontFamily: '"Pixelify Sans", monospace' }}
          className="text-green-500 text-center animate-pulse"
        >
          <p className="text-sm opacity-70 mb-2">
            SYSTEM HALTED // WAITING FOR INPUT
          </p>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tighter drop-shadow-[0_0_10px_rgba(34,197,94,0.8)]">
            ADINATH.R
          </h1>
        </div>

        {/* The Pixel Button */}
        <button
          onClick={() => setStarted(true)}
          style={{ fontFamily: '"Pixelify Sans", monospace' }}
          className="group relative px-8 py-4 bg-transparent border-4 border-green-600 text-green-500 text-xl md:text-2xl font-bold uppercase tracking-widest transition-all duration-100 hover:bg-green-600 hover:text-black active:scale-95"
        >
          {/* Hard Pixel Shadow (Solid box shadow for retro feel) */}
          <div className="absolute top-2 left-2 w-full h-full bg-green-900/30 -z-10 group-hover:top-0 group-hover:left-0 transition-all duration-100" />

          <span className="relative z-10 drop-shadow-[0_0_5px_rgba(34,197,94,0.8)]">
            [ INITIALIZE SYSTEM ]
          </span>
        </button>

        <p className="text-green-900 text-xs mt-4 font-mono">
          v2.0.25 // SECURE CONNECTION
        </p>
      </div>
    </div>
  );
};
export default StartScreen;
