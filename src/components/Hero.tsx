"use client";

import React from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ChevronDown, ArrowRight, Download, Radio } from "lucide-react";
import TypingEffect from "./TypingEffect";
import MagneticButton from "./MagneticButton";

// Load 3D Canvas dynamically on the client side only (prevents SSR errors)
const FloatingCanvas = dynamic(() => import("./FloatingCanvas"), { ssr: false });

export default function Hero() {
  const handleScrollTo = (id: string) => {
    const target = document.querySelector(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  const textContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const },
    },
  };

  return (
    <section
      id="home"
      className="relative min-h-screen w-full flex items-center justify-center overflow-hidden py-20 px-4 md:px-8 border-b border-gray-900/60"
    >
      {/* 3D Canvas Background & Cosmic Particle Layer */}
      <FloatingCanvas />

      {/* Grid overlay with radial gradient for depth */}
      <div className="absolute inset-0 space-grid pointer-events-none z-[-2]" />
      <div className="absolute inset-0 radial-mask pointer-events-none z-[-1]" />

      {/* Scanning HUD Overlay Line */}
      <div className="absolute inset-0 scanline-container pointer-events-none z-[1]" />

      <div className="w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 items-center gap-12 z-10 relative">
        {/* Left Side: Text Console */}
        <motion.div
          variants={textContainerVariants}
          initial="hidden"
          animate="visible"
          className="lg:col-span-7 flex flex-col items-start text-left gap-6"
        >
          {/* Neon Status Badge */}
          <motion.div
            variants={itemVariants}
            className="flex items-center gap-2 px-3 py-1 rounded-full border border-cyan-neon/30 bg-cyan-neon/5 text-cyan-neon text-xs font-semibold tracking-widest uppercase select-none glow-cyan"
          >
            <Radio className="w-3.5 h-3.5 animate-pulse text-cyan-neon" />
            <span className="relative flex h-2 w-2 mr-1">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-neon opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-neon"></span>
            </span>
            Gravity Engine: ENGAGED
          </motion.div>

          {/* Heading */}
          <motion.div variants={itemVariants} className="space-y-2">
            <h1 className="text-4xl md:text-6xl font-black font-sans leading-none tracking-tight">
              <span className="text-white">BONI</span>{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-neon via-blue-neon to-purple-neon glow-text-purple">
                PAVAN
              </span>
            </h1>
          </motion.div>

          {/* Typewriter text */}
          <motion.div variants={itemVariants} className="w-full">
            <TypingEffect />
          </motion.div>

          {/* Description */}
          <motion.p
            variants={itemVariants}
            className="text-gray-400 text-sm md:text-base leading-relaxed max-w-xl font-light"
          >
            A 3rd-year B.Tech Information Technology student based in Vijayawada, AP. 
            Designing web interfaces that challenge conventional web gravity, building 
            robust full-stack systems, and deploying neural nets.
          </motion.p>

          {/* CTA Buttons Grid */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap items-center gap-4 mt-4 w-full"
          >
            {/* Primary Glow button */}
            <MagneticButton
              onClick={() => handleScrollTo("#projects")}
              className="px-6 py-3 rounded-xl font-bold bg-gradient-to-r from-cyan-neon to-blue-neon text-white flex items-center gap-2 group shadow-[0_0_20px_rgba(6,182,212,0.35)] hover:shadow-[0_0_35px_rgba(6,182,212,0.65)] transition-all duration-300 border border-cyan-neon/30 text-sm"
            >
              Explore Zero-G Projects
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </MagneticButton>

            {/* Secondary Outline button */}
            <MagneticButton
              onClick={() => handleScrollTo("#contact")}
              className="px-6 py-3 rounded-xl font-semibold border border-purple-neon/40 hover:border-purple-neon bg-purple-neon/5 hover:bg-purple-neon/15 text-purple-neon hover:text-white transition-all duration-300 text-sm flex items-center gap-1.5"
            >
              Get In Touch
            </MagneticButton>

            {/* Resume button */}
            <MagneticButton
              onClick={() => alert("Downloading resume package... (Demo trigger)")}
              className="px-5 py-3 rounded-xl font-medium border border-gray-800 hover:border-gray-600 bg-gray-900/30 hover:bg-gray-900/60 text-gray-400 hover:text-white transition-all duration-300 text-sm flex items-center gap-1.5"
            >
              <Download className="w-4 h-4" />
              Resume
            </MagneticButton>
          </motion.div>
        </motion.div>

        {/* Right Side: Spacer for 3D sphere visualization on larger screens */}
        <div className="lg:col-span-5 h-[300px] lg:h-[450px] pointer-events-none select-none relative hidden lg:block">
          {/* Small decorative HUD grid element inside hero */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 rounded-full border border-dashed border-cyan-neon/10 animate-[spin_40s_linear_infinite]" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-60 h-60 rounded-full border border-double border-purple-neon/10 animate-[spin_20s_linear_reverse_infinite]" />
        </div>
      </div>

      {/* Down Scroll Indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1 cursor-pointer select-none" onClick={() => handleScrollTo("#about")}>
        <span className="text-[10px] text-gray-500 font-mono tracking-widest uppercase">
          GRAVITY AXIS
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        >
          <ChevronDown className="w-5 h-5 text-cyan-neon/60 hover:text-cyan-neon transition-colors" />
        </motion.div>
      </div>
    </section>
  );
}
