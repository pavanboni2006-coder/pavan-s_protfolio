"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const texts = [
  "Hi, I'm Boni Pavan",
  "3rd Year B.Tech IT Student",
  "Full Stack & AI/ML Enthusiast",
  "Java & Python Developer",
];

export default function TypingEffect() {
  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(100);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    const fullText = texts[currentTextIndex];

    const handleType = () => {
      if (!isDeleting) {
        // Typing characters
        setCurrentText(fullText.substring(0, currentText.length + 1));
        
        if (currentText === fullText) {
          // Pause at the end of typing
          setTypingSpeed(1500); // Wait 1.5 seconds
          setIsDeleting(true);
        } else {
          setTypingSpeed(70 + Math.random() * 40); // Random speed for realistic typing
        }
      } else {
        // Deleting characters
        setCurrentText(fullText.substring(0, currentText.length - 1));
        
        if (currentText === "") {
          setIsDeleting(false);
          setCurrentTextIndex((prev) => (prev + 1) % texts.length);
          setTypingSpeed(300); // Short pause before typing next
        } else {
          setTypingSpeed(35); // Deleting is faster
        }
      }
    };

    timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentTextIndex, typingSpeed]);

  return (
    <div className="flex items-center min-h-[40px] select-none">
      <h2 className="text-xl md:text-2xl font-mono tracking-tight font-semibold">
        <span className="text-gray-300">Sir/Madam: </span>
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-neon via-blue-neon to-purple-neon font-bold glow-text-cyan">
          {currentText}
        </span>
        <span
          className="inline-block ml-1 w-2.5 h-5 bg-cyan-neon shadow-[0_0_8px_#06b6d4] animate-pulse"
        />
      </h2>
    </div>
  );
}
