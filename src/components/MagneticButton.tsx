"use client";

import React, { useRef, useState } from "react";
import { motion } from "framer-motion";

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  range?: number;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  type?: "button" | "submit" | "reset";
}

export default function MagneticButton({
  children,
  className = "",
  range = 45,
  onClick,
  type = "button",
}: MagneticButtonProps) {
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent) => {
    const btn = buttonRef.current;
    if (!btn) return;

    const { clientX, clientY } = e;
    const { left, top, width, height } = btn.getBoundingClientRect();
    
    // Center of the button
    const centerX = left + width / 2;
    const centerY = top + height / 2;

    // Distance from cursor to button center
    const dx = clientX - centerX;
    const dy = clientY - centerY;

    // Pull calculations
    const pullX = dx * 0.15;
    const pullY = dy * 0.15;

    setPosition({ x: pullX, y: pullY });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  return (
    <motion.button
      ref={buttonRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}
      className={`relative cursor-pointer select-none active:scale-95 ${className}`}
      onClick={onClick}
      type={type}
    >
      {children}
    </motion.button>
  );
}
