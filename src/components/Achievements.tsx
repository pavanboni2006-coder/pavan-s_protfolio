"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Lightbulb, Trophy, Monitor, Cpu, Calendar, Star } from "lucide-react";
import { useZeroGravity } from "../hooks/useZeroGravity";

interface TimelineItem {
  id: string;
  title: string;
  subtitle: string;
  date: string;
  description: string;
  icon: React.ReactNode;
  theme: "cyan" | "purple" | "blue" | "emerald";
}

const milestones: TimelineItem[] = [
  {
    id: "ach-1",
    title: "2nd Prize - IDEATHON",
    subtitle: "Innovation & Pitch Competition",
    date: "2025",
    description: "Awarded 2nd Prize for pitch presentation and conceptual solution addressing local environmental sustainability workflows.",
    icon: <Lightbulb className="w-5 h-5" />,
    theme: "cyan",
  },
  {
    id: "ach-2",
    title: "2nd Prize - Project Expo",
    subtitle: "Technical Prototype Display",
    date: "2025",
    description: "Secured runner-up position for building and presenting a full-scale working hardware/software integrated prototype.",
    icon: <Cpu className="w-5 h-5" />,
    theme: "purple",
  },
  {
    id: "ach-3",
    title: "3rd Prize - PPT Presentation",
    subtitle: "Technical Paper Presentation",
    date: "2024",
    description: "Ranked 3rd in research presentation summarizing recent advances in Artificial Intelligence and Web Technologies.",
    icon: <Monitor className="w-5 h-5" />,
    theme: "blue",
  },
  {
    id: "ach-4",
    title: "SIH Participant",
    subtitle: "Smart India Hackathon",
    date: "2024",
    description: "Represented university in solving nation-wide public sector problems, collaborating with developers under tight schedules.",
    icon: <Trophy className="w-5 h-5" />,
    theme: "emerald",
  },
];

function TimelineCard({ item, index }: { item: TimelineItem; index: number }) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(cardRef, { once: true, margin: "-100px" });

  // Floating zero-G parameters tailored per item index to prevent synchrony
  const float = useZeroGravity({
    bobRange: 10 + (index % 3) * 3,
    bobSpeed: 0.8 + (index % 2) * 0.3,
    repelForce: 30,
    repelRadius: 200,
  });

  const themeClasses = {
    cyan: {
      border: "border-cyan-neon/20 hover:border-cyan-neon/40",
      iconBg: "bg-cyan-neon/10 border-cyan-neon/20 text-cyan-neon [box-shadow:0_0_15px_rgba(6,182,212,0.15)]",
      lineGlow: "bg-cyan-neon shadow-[0_0_10px_#06b6d4]",
      textGlow: "text-cyan-neon glow-text-cyan",
    },
    purple: {
      border: "border-purple-neon/20 hover:border-purple-neon/40",
      iconBg: "bg-purple-neon/10 border-purple-neon/20 text-purple-neon [box-shadow:0_0_15px_rgba(168,85,247,0.15)]",
      lineGlow: "bg-purple-neon shadow-[0_0_10px_#a855f7]",
      textGlow: "text-purple-neon glow-text-purple",
    },
    blue: {
      border: "border-blue-neon/20 hover:border-blue-neon/40",
      iconBg: "bg-blue-neon/10 border-blue-neon/20 text-blue-neon [box-shadow:0_0_15px_rgba(59,130,246,0.15)]",
      lineGlow: "bg-blue-neon shadow-[0_0_10px_#3b82f6]",
      textGlow: "text-blue-neon glow-text-blue",
    },
    emerald: {
      border: "border-emerald-500/20 hover:border-emerald-500/40",
      iconBg: "bg-emerald-500/10 border-emerald-500/20 text-emerald-400 [box-shadow:0_0_15px_rgba(16,185,129,0.15)]",
      lineGlow: "bg-emerald-400 shadow-[0_0_10px_#34d399]",
      textGlow: "text-emerald-400 [text-shadow:0_0_10px_rgba(16,185,129,0.4)]",
    },
  };

  const currentTheme = themeClasses[item.theme];

  // Alternates sides (left side vs right side of axis on desktop)
  const isLeft = index % 2 === 0;

  return (
    <div
      ref={cardRef}
      className={`relative w-full flex flex-col md:flex-row items-center justify-center my-10 md:my-0 ${
        isLeft ? "md:justify-start" : "md:justify-end"
      }`}
    >
      {/* Visual glowing milestone node on the central line */}
      <div className="absolute left-1/2 -translate-x-1/2 top-4 md:top-1/2 md:-translate-y-1/2 z-20 flex items-center justify-center">
        <motion.div
          animate={{ scale: isInView ? [1, 1.25, 1] : 1 }}
          transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 1 }}
          className={`w-4 h-4 rounded-full border border-dark-space ${currentTheme.lineGlow}`}
        />
      </div>

      {/* Timeline Card */}
      <motion.div
        ref={float.ref}
        style={float.style}
        initial={{ opacity: 0, x: isLeft ? -80 : 80 }}
        animate={isInView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className={`w-full md:w-[44%] p-6 rounded-3xl border bg-dark-card/90 backdrop-blur-xl transition-all duration-300 relative ${
          currentTheme.border
        }`}
      >
        {/* Card Header Details */}
        <div className="flex items-center gap-4 mb-3">
          <div className={`w-10 h-10 rounded-xl border flex items-center justify-center ${currentTheme.iconBg}`}>
            {item.icon}
          </div>
          <div>
            <h3 className="font-bold text-base text-white tracking-tight leading-snug">
              {item.title}
            </h3>
            <span className="text-[10px] font-mono text-gray-500 tracking-wider">
              {item.subtitle}
            </span>
          </div>
        </div>

        {/* Description body */}
        <p className="text-gray-400 text-xs leading-relaxed font-light mb-4">
          {item.description}
        </p>

        {/* Footer date / taxonomy */}
        <div className="flex items-center justify-between border-t border-gray-900/60 pt-3 text-[10px] font-mono text-gray-500">
          <div className="flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5" />
            <span>DATE_LOCK: {item.date}</span>
          </div>
          <span className={currentTheme.textGlow}>STABLE_AXIS</span>
        </div>
      </motion.div>
    </div>
  );
}

export default function Achievements() {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section
      id="achievements"
      ref={sectionRef}
      className="relative min-h-screen w-full flex items-center justify-center py-24 px-4 md:px-8 border-b border-gray-900/60 overflow-hidden bg-dark-space/20"
    >
      {/* Background radial overlays */}
      <div className="absolute top-1/4 left-1/4 w-[350px] h-[350px] rounded-full bg-purple-neon/5 blur-[120px] pointer-events-none select-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[350px] h-[350px] rounded-full bg-cyan-neon/5 blur-[120px] pointer-events-none select-none" />

      <div className="w-full max-w-6xl mx-auto z-10 relative">
        {/* Section Heading */}
        <div className="flex flex-col items-center mb-24 text-center">
          <span className="text-[10px] text-cyan-neon font-mono tracking-widest uppercase mb-2 block">
            CHRONO_EVENTS
          </span>
          <h2 className="text-3xl md:text-5xl font-black tracking-tight text-white select-none">
            COSMIC <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-neon to-purple-neon">TIMELINE</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-neon to-purple-neon mt-4 rounded-full" />
        </div>

        {/* Timeline Axis Container */}
        <div className="relative w-full flex flex-col md:gap-16">
          {/* Central Vertical Line (hidden/stacked on small screens) */}
          <div className="absolute left-1/2 -translate-x-1/2 top-4 bottom-4 w-[1px] bg-gradient-to-b from-cyan-neon via-purple-neon to-blue-neon opacity-20 pointer-events-none" />
          <div className="absolute left-1/2 -translate-x-1/2 top-4 bottom-4 w-[1px] border-l border-dashed border-white/10 pointer-events-none" />

          {/* Timeline Nodes */}
          {milestones.map((item, index) => (
            <TimelineCard key={item.id} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
