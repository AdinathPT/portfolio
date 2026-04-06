import React from "react";
import TiltCard from "../TiltCard.jsx";
import { Trophy } from "lucide-react";
const AchievementFolder = ({ title, rank, desc, onHover, onClick }) => {
  return (
    <TiltCard
      onHover={onHover}
      onClick={onClick}
      className="group relative bg-black/80 border-2 border-white/20 transition-all duration-500 cursor-pointer overflow-visible hover:border-yellow-500 hover:shadow-[0_0_20px_rgba(234,179,8,0.2)]"
      style={{
        clipPath: "polygon(0 0, 40% 0, 45% 15%, 100% 15%, 100% 100%, 0 100%)",
        marginTop: "1.5rem",
        paddingTop: "1rem",
      }}
    >
      {/* Tab */}
      <div className="absolute top-0 left-0 w-[40%] h-[15%] bg-white/5 border-b border-white/10 flex items-center px-4">
        <span className="text-[9px] font-bold tracking-widest text-yellow-500/80">
          ACH_LOG
        </span>
      </div>

      {/* Content */}
      <div className="p-6 relative z-10 mt-2">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg font-bold text-white group-hover:text-yellow-400 transition-colors">
            {title}
          </h3>
          <Trophy
            className="text-yellow-500 opacity-50 group-hover:opacity-100 transition-opacity pixel-icon"
            size={24}
          />
        </div>

        <div className="inline-block bg-yellow-500/10 text-yellow-300 text-[10px] px-2 py-0.5 border border-yellow-500/30 mb-3">
          {rank}
        </div>

        <p className="text-sm text-neutral-400 font-mono leading-relaxed border-t border-white/10 pt-3">
          {desc}
        </p>
      </div>
    </TiltCard>
  );
};
export default AchievementFolder;
