import React from "react";
import TiltCard from "../TiltCard.jsx";

import GlitchText from "../../GlitchTxt.jsx";
import { GraduationCap } from "lucide-react";
const EducationFolder = ({
  degree,
  institution,
  date,
  location,
  onHover,
  onClick,
}) => {
  return (
    <TiltCard
      onHover={onHover}
      onClick={onClick}
      className="group relative bg-black/80 border-2 border-white/20 transition-all duration-500 cursor-pointer overflow-visible hover:border-green-500 hover:shadow-[0_0_20px_rgba(34,197,94,0.2)]"
      style={{
        clipPath: "polygon(0 0, 40% 0, 45% 15%, 100% 15%, 100% 100%, 0 100%)",
        marginTop: "1.5rem",
        paddingTop: "1rem",
      }}
    >
      {/* Tab */}
      <div className="absolute top-0 left-0 w-[40%] h-[15%] bg-white/5 border-b border-white/10 flex items-center px-4">
        <span className="text-[9px] font-bold tracking-widest text-green-500/80">
          EDU_LOG
        </span>
      </div>

      {/* Content */}
      <div className="p-6 relative z-10 mt-2">
        <h3 className="text-xl font-bold text-white group-hover:text-green-400 transition-colors mb-2">
          <GlitchText text={degree} trigger="scroll" delay={200} />
        </h3>
        <div className="text-neutral-400 text-sm font-mono space-y-2">
          <div className="border-l-2 border-green-500/50 pl-3">
            {institution}
          </div>
          <div className="flex justify-between text-xs text-green-500/80 pt-2 border-t border-white/10">
            <span>{location}</span>
            <span>{date}</span>
          </div>
        </div>
      </div>

      {/* Icon */}
      <div className="absolute top-[20%] right-4 opacity-10 pointer-events-none group-hover:opacity-20 transition-opacity">
        <GraduationCap className="pixel-icon" size={60} />
      </div>
    </TiltCard>
  );
};

export default EducationFolder;
