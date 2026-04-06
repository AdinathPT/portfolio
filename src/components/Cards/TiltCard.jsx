import React, { useRef, useState } from "react";

const TiltCard = ({ children, className, onHover, onClick, style }) => {
  const cardRef = useRef(null);
  const [transform, setTransform] = useState("");

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    // Magnetic pull + Tilt
    const rotateX = ((y - centerY) / 30) * -1;
    const rotateY = (x - centerX) / 30;

    setTransform(
      `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`
    );
  };

  const handleMouseLeave = () => {
    onHover?.("leave");
    setTransform(
      `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`
    );
  };

  const handleMouseEnter = () => {
    onHover?.("enter");
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={handleMouseEnter}
      onClick={onClick}
      style={{ ...style, transform }}
      className={`transition-all duration-300 ease-out will-change-transform ${className}`}
    >
      {children}
    </div>
  );
};
export default TiltCard;
