import { useState, useEffect } from "react";
import {
  Github,
  Linkedin,
  Mail,
  Briefcase,
  Cpu,
  Terminal,
  Zap,
  Monitor,
  Volume2,
  VolumeX,
  Trophy,
  GraduationCap,
} from "lucide-react";
// --- COMPONENTS ---
import BootSequence from "./components/Bootseq.jsx";
import ParallaxBackground from "./components/ParallaxBg.jsx";
import PixelRain from "./components/PixelRain.jsx";
import PixelCursor from "./components/PixelCursor.jsx";
import HolographicEntry from "./components/HoloReveal.jsx";
import GlitchText from "./components/GlitchTxt.jsx";
import TiltCard from "./components/Cards/TiltCard.jsx";
import ExperienceCard from "./components/Cards/ExpCard.jsx";
import ProjectFolder from "./components/Cards/FolderDesigns/ProjectFolder.jsx";
import EducationFolder from "./components/Cards/FolderDesigns/EduFolder.jsx";
import AchievementFolder from "./components/Cards/FolderDesigns/AchiveFolder.jsx";
import AnimatedProgressBar from "./components/AniProgressBar.jsx";
import SystemDiagnostics from "./components/SysDiag.jsx";
import CmdFooter from "./components/CmdFooter.jsx";
import useScrollParticles from "./components/useScrollParticles.jsx";
// --- UTILITY HOOKS ---
import { useSound } from "./utils/sounds.jsx";
//--- DATA ---
import projects from "../Data/Project.json";
import stack from "../Data/stack.json";
import experience from "../Data/experience.json";
import achievements from "../Data/achievements.json";
import education from "../Data/education.json";
import Links from "../Data/Links.json";
// --- MAIN COMPONENT ---

import "./App.css";
import StartScreen from "./StartScreen.jsx";
export default function EnhancedPortfolio() {
  const [activeSection, setActiveSection] = useState("hero");
  const [crtMode, setCrtMode] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [clicks, setClicks] = useState([]);
  const [isBooting, setIsBooting] = useState(true);
  const [started, setStarted] = useState(false);
  const { playSound } = useSound(soundEnabled);
  useScrollParticles()
  const handleGlobalClick = (e) => {
    const id = Date.now();
    setClicks((prev) => [...prev, { x: e.clientX, y: e.clientY, id }]);
    setTimeout(() => {
      setClicks((prev) => prev.filter((c) => c.id !== id));
    }, 1000);
    playSound("click");
  };

  useEffect(() => {
    const sectionIds = ["hero", "experience", "work", "achievements", "stack"];

    const handleScrollSpy = () => {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(entry.target.id);
            }
          });
        },
        {
          root: null,
          rootMargin: "-20% 0px -80% 0px", // Critical Fix: Active only when section is near top
          threshold: 0, // Trigger as soon as it touches the "active zone"
        }
      );

      let sectionsFound = 0;

      sectionIds.forEach((id) => {
        const element = document.getElementById(id);
        if (element) {
          observer.observe(element);
          sectionsFound++;
        }
      });

      if (sectionsFound === 0) {
        // Retry if sections weren't found (e.g., during boot sequence)
        setTimeout(handleScrollSpy, 500);
      }

      return observer; // Return for cleanup
    };

    // Initial attempt with a small delay to allow React to render the DOM
    const timer = setTimeout(() => {
      const observer = handleScrollSpy();

      // Cleanup function needs to access the observer created inside
      return () => observer?.disconnect();
    }, 100);

    return () => clearTimeout(timer);
  }, []); // Empty dependency array
  const handleEventSound = (type) => {
    if (type === "enter") playSound("hover");
    if (type === "progresshover") playSound("progresshover");
  };
  if (!started) {
    return <StartScreen setStarted={setStarted} />;
  }
  return (
    <>
      {isBooting ? (
        <BootSequence onComplete={() => setIsBooting(false)} />
      ) : (
        <div
          onClick={handleGlobalClick}
          className={`min-h-screen bg-neutral-950 text-green-50 selection:bg-green-500 selection:text-black overflow-x-hidden relative cursor-none ${
            crtMode ? "crt-effect" : ""
          }`}
          style={{ fontFamily: '"Pixelify Sans", monospace' }}
        >
          <PixelCursor />
          <ParallaxBackground />
          <PixelRain />
          <SystemDiagnostics />

          {/* Click Effects */}
          {clicks.map((click) => (
            <div
              key={click.id}
              className="fixed pointer-events-none z-[101]"
              style={{ left: click.x, top: click.y }}
            >
              <div
                className="absolute -translate-x-1/2 -translate-y-1/2 border-2 border-green-400"
                style={{
                  animation: "expandPixelRing 0.5s steps(4) forwards",
                  imageRendering: "pixelated",
                }}
              />
              <div
                className="absolute border border-green-500/50"
                style={{
                  animation: "expandSquare 0.6s ease-out forwards",
                  imageRendering: "pixelated",
                }}
              />

              <div
                className="absolute h-[2px] bg-green-500/50 -translate-y-1/2 -translate-x-1/2"
                style={{
                  width: "40px",
                  animation: "crosshairExpand 0.3s ease-out forwards",
                }}
              />
              <div
                className="absolute w-[2px] bg-green-500/50 -translate-y-1/2 -translate-x-1/2"
                style={{
                  height: "40px",
                  animation: "crosshairExpand 0.3s ease-out forwards",
                }}
              />
              {[...Array(12)].map((_, i) => (
                <div
                  key={i}
                  className="absolute w-2 h-2 bg-green-300"
                  style={{
                    "--angle": `${i * 30}deg`,
                    animation: "pixelBurst 0.5s steps(5) forwards",
                    imageRendering: "pixelated",
                  }}
                />
              ))}
            </div>
          ))}

          {/* --- HUD HEADER --- */}
          <header className="fixed top-0 w-full z-40 p-6 flex justify-between items-start pointer-events-none mix-blend-difference">
            <div className="pointer-events-auto">
              <h1
                className="text-2xl font-bold tracking-tighter glitch-wrapper"
                data-text="ADINATH_R"
              >
                ADINATH_R
              </h1>
              <div className="text-xs text-green-500 flex items-center gap-2 mt-1 opacity-80">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                SYSTEM_ONLINE
              </div>
            </div>

            <div className="flex gap-4 pointer-events-auto">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setSoundEnabled(!soundEnabled);
                }}
                className="p-2 border border-white/20 hover:bg-white hover:text-black transition-colors"
              >
                {soundEnabled ? (
                  <Volume2 className="pixel-icon" size={16} />
                ) : (
                  <VolumeX className="pixel-icon" size={16} />
                )}
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setCrtMode(!crtMode);
                }}
                className={`p-2 border transition-colors ${
                  crtMode
                    ? "bg-green-500 text-black border-green-500"
                    : "border-white/20 hover:bg-white hover:text-black"
                }`}
              >
                <Monitor className="pixel-icon" size={16} />
              </button>
            </div>
          </header>

          {/* --- FLOATING NAV --- */}
          <nav className="fixed right-6 top-1/2 -translate-y-1/2 z-40 flex flex-col gap-4 pointer-events-auto">
            {["hero", "experience", "work", "achievements", "stack"].map(
              (id) => (
                <a
                  key={id}
                  href={`#${id}`}
                  // Manually setting active on click ensures instant feedback
                  onClick={() => setActiveSection(id)}
                  onMouseEnter={() => handleEventSound("enter")}
                  className={`w-3 h-3 border border-white/50 transition-all duration-300 ${
                    activeSection === id
                      ? "bg-green-500 scale-150 border-green-500 shadow-[0_0_10px_rgba(34,197,94,0.8)]" // Added Glow
                      : "hover:bg-white"
                  }`}
                  aria-label={`Scroll to ${id}`}
                />
              )
            )}
          </nav>
          <main>
            {/* --- HERO SECTION --- */}
            <section
              id="hero"
              className="min-h-screen flex items-center justify-center relative overflow-hidden"
            >
              <div
                className="absolute inset-0 opacity-10 pointer-events-none"
                style={{
                  backgroundImage:
                    "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
                  backgroundSize: "40px 40px",
                }}
              />

              <HolographicEntry delay={100}>
                <div className="container px-6 relative z-10">
                  <div className="max-w-4xl mx-auto">
                    <div className="inline-flex items-center gap-2 border border-green-500/30 px-3 py-1 mb-8 text-green-400 text-sm font-bold tracking-widest bg-green-900/10">
                      <Terminal className="pixel-icon" size={14} />
                      <span>INITIALIZING V2.0</span>
                    </div>

                    <h1 className="text-5xl md:text-8xl font-bold leading-none tracking-tighter mb-8">
                      SOFTWARE <br />
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-600">
                        <GlitchText text="ENGINEER" trigger="loop" />
                      </span>
                    </h1>

                    <p className="text-xl md:text-2xl text-neutral-400 max-w-2xl leading-relaxed mb-12">
                      &gt; Building scalable Full Stack systems &{" "}
                      <br className="hidden md:block" />
                      high-performance AI pipelines.
                    </p>

                    <div className="flex flex-wrap gap-4">
                      <TiltCard
                        onHover={handleEventSound}
                        className="group cursor-pointer"
                      >
                        <a
                          href="#work"
                          className="bg-white text-black px-8 py-4 font-bold flex items-center gap-3 border-2 border-white hover:bg-transparent hover:text-white transition-colors"
                        >
                          <Cpu className="pixel-icon" /> VIEW_PROJECTS
                        </a>
                      </TiltCard>
                      <TiltCard
                        onHover={handleEventSound}
                        className="group cursor-pointer"
                      >
                        <a
                          href="#stack"
                          className="bg-transparent px-8 py-4 font-bold flex items-center gap-3 border-2 border-white/20 hover:border-green-500 hover:text-green-400 transition-colors"
                        >
                          <Mail className="pixel-icon" /> CONTACT_ME
                        </a>
                      </TiltCard>
                    </div>
                  </div>
                </div>
              </HolographicEntry>
            </section>

            {/* --- EXPERIENCE SECTION --- */}
            <section
              id="experience"
              className="py-24 px-6 border-y border-white/10 bg-neutral-900/50 backdrop-blur-sm relative z-10"
            >
              <div className="container mx-auto max-w-5xl">
                <div className="flex items-center gap-4 mb-16">
                  <Briefcase
                    className="text-green-500 animate-pulse pixel-icon"
                    size={40}
                  />
                  <h2 className="text-5xl md:text-6xl font-bold tracking-tight">
                    <GlitchText text="EXPERIENCE_LOG" trigger="scroll" />
                  </h2>
                </div>

                <div className="space-y-4">
                  {experience.map((exp, i) => (
                    <HolographicEntry key={i} delay={i * 200}>
                      <ExperienceCard
                        {...exp}
                        onHover={handleEventSound}
                        onClick={() => playSound("click")}
                      />
                    </HolographicEntry>
                  ))}
                </div>
              </div>
            </section>

            {/* --- PROJECTS --- */}
            <section id="work" className="py-32 px-6 relative z-10">
              <div className="container mx-auto max-w-6xl">
                <HolographicEntry>
                  <div className="flex items-end justify-between mb-16 border-b border-white/20 pb-8">
                    <h2 className="text-5xl md:text-7xl font-bold">
                      <GlitchText text="TOP_3_WORKS" trigger="scroll" />
                    </h2>
                    <div className="text-right hidden md:block">
                      <div className="text-xs text-neutral-500">DIRECTORY</div>
                      <div className="">/USR/BIN/PROJECTS</div>
                    </div>
                  </div>
                </HolographicEntry>

                <div className="grid md:grid-cols-3 gap-8">
                  {projects.map((p, i) => (
                    <HolographicEntry key={i} delay={i * 200}>
                      <ProjectFolder
                        {...p}
                        onHover={handleEventSound}
                        onClick={() => playSound("click")}
                      />
                    </HolographicEntry>
                  ))}
                </div>
              </div>
            </section>

            {/* --- EDUCATION & ACHIEVEMENTS --- */}
            <section
              id="education"
              className="py-24 px-6 border-y border-white/10 bg-neutral-900/50 backdrop-blur-sm relative z-10"
            >
              <div className="container mx-auto max-w-6xl grid md:grid-cols-2 gap-16">
                <div>
                  <HolographicEntry>
                    <div className="flex items-center gap-4 mb-12">
                      <GraduationCap
                        className="text-green-500 animate-bounce pixel-icon"
                        size={32}
                      />
                      <h2 className="text-3xl font-bold tracking-tight">
                        <GlitchText text="ACADEMIC_DATA" trigger="scroll" />
                      </h2>
                    </div>
                  </HolographicEntry>

                  <div className="space-y-6">
                    {education.map((edu, i) => (
                      <HolographicEntry key={i} delay={i * 200}>
                        <EducationFolder
                          {...edu}
                          onHover={handleEventSound}
                          onClick={() => playSound("click")}
                        />
                      </HolographicEntry>
                    ))}
                  </div>
                </div>

                <div id="achievements">
                  <HolographicEntry delay={200}>
                    <div className="flex items-center gap-4 mb-12">
                      <Trophy
                        className="text-yellow-500 animate-pulse pixel-icon"
                        size={32}
                      />
                      <h2 className="text-3xl font-bold tracking-tight">
                        <GlitchText text="TROPHY_CASE" trigger="scroll" />
                      </h2>
                    </div>
                  </HolographicEntry>

                  <div className="space-y-6">
                    {achievements.map((ach, i) => (
                      <HolographicEntry key={i} delay={i * 200 + 200}>
                        <AchievementFolder
                          {...ach}
                          onHover={handleEventSound}
                          onClick={() => playSound("click")}
                        />
                      </HolographicEntry>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* --- TECH STACK --- */}
            <section
              id="stack"
              className="py-32 px-6 bg-white text-black relative z-10"
            >
              <div className="container mx-auto max-w-6xl">
                <HolographicEntry>
                  <div className="flex items-center gap-4 mb-16">
                    <Zap className="animate-pulse pixel-icon" />
                    <h2 className="text-4xl font-bold">
                      <GlitchText text="SYSTEM_CAPABILITIES" trigger="scroll" />
                    </h2>
                  </div>
                </HolographicEntry>

                <div className="grid md:grid-cols-2 gap-x-12 gap-y-8">
                  {stack.map((tech, i) => (
                    <HolographicEntry key={i} delay={i * 100}>
                      <div
                        className="group"
                        onMouseEnter={() => handleEventSound("progresshover")}
                      >
                        <div className="flex justify-between mb-2 text-xl font-bold">
                          <span>
                            <GlitchText
                              text={tech.name}
                              trigger="scroll"
                              delay={200 + i * 50}
                            />
                          </span>
                          <span>{tech.level}%</span>
                        </div>
                        <AnimatedProgressBar
                          level={tech.level}
                          delay={200 + i * 50}
                        />
                      </div>
                    </HolographicEntry>
                  ))}
                </div>

                <div className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-8 pt-12 border-t-4 border-black">
                  <a
                    href={Links.github}
                    onMouseEnter={() => playSound("linkhover")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 font-bold hover:underline"
                  >
                    <Github className="pixel-icon" /> GITHUB
                  </a>
                  <a
                    href={Links.linkedin}
                    onMouseEnter={() => playSound("linkhover")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 font-bold hover:underline"
                  >
                    <Linkedin className="pixel-icon" /> LINKEDIN
                  </a>
                  <a
                    // href={`mailto:${Links.mail}`}
                    href={`https://mail.google.com/mail/?view=cm&fs=1&to=${Links.mail}&su=Hello Adinath Check your website&body=Wanted to connect with you.&tf=1`}
                    onMouseEnter={() => playSound("linkhover")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 font-bold hover:underline"
                  >
                    <Mail className="pixel-icon" /> EMAIL
                  </a>
                  <a
                    href={Links.resume}
                    onMouseEnter={() => playSound("linkhover")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 font-bold hover:underline"
                  >
                    <Briefcase className="pixel-icon" /> RESUME
                  </a>
                </div>
              </div>
            </section>
          </main>

          <CmdFooter />
        </div>
      )}
    </>
  );
}
