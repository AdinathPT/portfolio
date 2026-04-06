import React, { useState } from "react";
import TiltCard from "../TiltCard";
import GlitchText from "../../GlitchTxt";
import { ExternalLink } from "lucide-react";
import IconRenderer from "../../../utils/IconRenderer";
const ProjectFolder = ({
  name,
  desc,
  stats,
  icon,
  link,
  details,
  onHover,
  onClick,
}) => {
  const [isOpen, setIsOpen] = useState(false);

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
        clipPath: "polygon(0 0, 40% 0, 45% 15%, 100% 15%, 100% 100%, 0 100%)",
        marginTop: "1.5rem",
        paddingTop: "1rem",
      }}
    >
      {/* Folder Tab with Stats */}
      <div className="absolute top-0 left-0  w-[40%] h-[15%] bg-white/5 border-b border-white/10 flex items-center px-4">
        <span className="text-[9px] font-bold tracking-widest text-green-500/80 truncate w-full">
          {stats}
        </span>
      </div>

      <div className="p-6 md:p-8 relative z-10 mt-8">
        <div className="flex justify-between items-start mb-4">
          <div className="text-4xl text-white group-hover:text-green-400 transition-colors">
            <IconRenderer iconName={icon} />
          </div>
          <a href={link} target="_blank" rel="noopener noreferrer">
            <ExternalLink className="opacity-0 group-hover:opacity-100 transition-opacity text-green-500 pixel-icon" />
          </a>
        </div>

        <div className="mt-2">
          <h3 className="text-2xl font-bold tracking-tight text-white group-hover:text-green-400 transition-colors mb-2">
            <GlitchText text={name} trigger="scroll" delay={200} />
          </h3>
          <p className="text-neutral-400 text-sm font-mono leading-relaxed">
            {desc}
          </p>
        </div>
      </div>

      {/* Expandable Project Details */}
      <div
        className={`grid transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
          isOpen
            ? "grid-rows-[1fr] opacity-100 pb-6"
            : "grid-rows-[0fr] opacity-0 pb-0"
        }`}
      >
        <div className="overflow-hidden">
          <div className="px-6 md:px-8 border-t border-dashed border-white/20 bg-white/5 mx-6 mt-2 pt-6">
            <ul className="space-y-3 text-xs md:text-sm text-neutral-300 relative list-none">
              {details.map((point, i) => (
                <li key={i} className="flex items-start gap-2 group/item">
                  <span className="text-green-500 group-hover/item:translate-x-1 transition-transform">
                    ›
                  </span>
                  <span className="leading-relaxed">{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </TiltCard>
  );
};
export default ProjectFolder;
