import React, { useState } from "react";
import { Briefcase, ChevronDown, ChevronRight } from "lucide-react";
import TiltCard from "./TiltCard.jsx";
import GlitchText from "../GlitchTxt.jsx";
const ExperienceCard = ({
  role,
  company,
  date,
  type,
  details,
  onHover,
  onClick,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [fileId] = useState(() => Math.floor(Math.random() * 9999));

  return (
    <TiltCard
      onHover={onHover}
      onClick={() => {
        setIsOpen(!isOpen);
        onClick?.("click");
      }}
      className={`group relative bg-black/80 border-2 border-white/20 transition-all duration-500 cursor-pointer overflow-visible ${
        isOpen
          ? "border-green-500 shadow-[0_0_20px_rgba(34,197,94,0.2)]"
          : "hover:border-white/40"
      }`}
      style={{
        // Custom Folder Shape via Clip Path: Top-left tab, flat top right
        clipPath: "polygon(0 0, 40% 0, 45% 15%, 100% 15%, 100% 100%, 0 100%)",
        marginTop: "1.5rem", // Space for the tab sticking up
        paddingTop: "1rem", // Internal spacing to account for tab area
      }}
    >
      {/* Folder Tab Label (Visually positioned in the tab area) */}
      <div className="absolute top-0 left-0 w-[40%] h-[15%] bg-white/5 border-b border-white/10 flex items-center px-4">
        <span className="text-[10px] font-bold tracking-widest text-green-500/80">
          FILE_ID: {fileId}
        </span>
      </div>

      {/* Main Card Content */}
      <div className="p-6 md:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 relative z-10 mt-2">
        <div className="flex items-start gap-4">
          <div
            className={`mt-1 p-2 border ${
              isOpen
                ? "bg-green-500 text-black border-green-500"
                : "border-white/20 text-white"
            } transition-colors duration-300`}
          >
            {isOpen ? (
              <ChevronDown className="pixel-icon" size={20} />
            ) : (
              <ChevronRight className="pixel-icon" size={20} />
            )}
          </div>
          <div>
            <h3 className="text-2xl font-bold tracking-tight text-white group-hover:text-green-400 transition-colors">
              <GlitchText text={role} trigger="scroll" delay={200} />
            </h3>
            <div className="flex items-center gap-3 text-neutral-400 mt-1 font-mono text-sm">
              <span className="text-white border-b border-green-500/50 pb-0.5">
                <GlitchText text={company} trigger="scroll" delay={400} />
              </span>
              <span>//</span>
              <span>{type}</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4 pl-14 md:pl-0">
          <div className="text-right">
            <div className="font-bold text-xl text-white">
              <GlitchText text={date} trigger="scroll" delay={600} />
            </div>
            <div className="text-xs text-neutral-500 uppercase tracking-widest">
              Duration
            </div>
          </div>
        </div>
      </div>

      {/* Folder Content (Sliding Drawer Animation) */}
      <div
        className={`grid transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
          isOpen
            ? "grid-rows-[1fr] opacity-100 pb-6"
            : "grid-rows-[0fr] opacity-0 pb-0"
        }`}
      >
        <div className="overflow-hidden">
          <div className="px-6 md:px-8 md:pl-20 border-t border-dashed border-white/20 bg-white/5 mx-6 mt-2 pt-6">
            {/* "Paper" background effect inside folder */}
            <div className="space-y-3 text-sm md:text-base text-neutral-300 relative">
              {/* Decorative line */}
              <div className="absolute left-[-20px] top-0 bottom-0 w-[2px] bg-green-500/20"></div>

              {details.map((point, i) => (
                <div
                  key={i}
                  className="flex items-start gap-3 hover:text-white transition-colors group/item"
                >
                  <span className="text-green-500 mt-1 group-hover/item:translate-x-1 transition-transform">
                    ➜
                  </span>
                  <p className="leading-relaxed">
                    <span className="text-green-400 font-bold opacity-80">
                      [{point.label}]
                    </span>{" "}
                    {point.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="absolute top-[20%] right-6 opacity-10 pointer-events-none group-hover:opacity-20 transition-opacity">
        <Briefcase className="pixel-icon" size={80} />
      </div>
    </TiltCard>
  );
};
export default ExperienceCard;
