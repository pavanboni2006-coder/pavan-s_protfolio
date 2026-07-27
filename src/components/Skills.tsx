"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Code, Layers, Database, Wrench, Binary, Blocks } from "lucide-react";
import { useZeroGravity } from "../hooks/useZeroGravity";

interface SkillCategory {
  title: string;
  icon: React.ReactNode;
  color: "cyan" | "purple" | "blue" | "emerald";
  skills: string[];
}

const categories: SkillCategory[] = [
  {
    title: "Languages & Core",
    icon: <Code className="w-5 h-5" />,
    color: "cyan",
    skills: ["Java", "Python", "C", "JavaScript", "HTML/CSS", "Data Structures"],
  },
  {
    title: "Frameworks & Backend",
    icon: <Layers className="w-5 h-5" />,
    color: "purple",
    skills: ["React.js", "Django", "Flask", "Tailwind CSS", "Next.js"],
  },
  {
    title: "Databases",
    icon: <Database className="w-5 h-5" />,
    color: "blue",
    skills: ["MySQL", "SQLite", "PostgreSQL"],
  },
  {
    title: "Tools & Environments",
    icon: <Wrench className="w-5 h-5" />,
    color: "emerald",
    skills: ["GitHub", "VS Code", "Figma", "Jupyter Notebook", "Git"],
  },
];

export default function Skills() {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  // Zero-Gravity floating hooks for category cards
  const floatCard1 = useZeroGravity({ bobRange: 15, bobSpeed: 0.85, repelForce: 12, repelRadius: 180 });
  const floatCard2 = useZeroGravity({ bobRange: 18, bobSpeed: 0.7, repelForce: 15, repelRadius: 180 });
  const floatCard3 = useZeroGravity({ bobRange: 13, bobSpeed: 1.1, repelForce: 10, repelRadius: 180 });
  const floatCard4 = useZeroGravity({ bobRange: 16, bobSpeed: 0.95, repelForce: 14, repelRadius: 180 });

  const floatCards = [floatCard1, floatCard2, floatCard3, floatCard4];

  // Neon theme styles mapping
  const themeClasses = {
    cyan: {
      panel: "glass-panel-cyan hover:border-cyan-neon/40",
      text: "text-cyan-neon glow-text-cyan",
      badge: "bg-cyan-neon/5 border-cyan-neon/20 text-cyan-neon hover:bg-cyan-neon/15 hover:border-cyan-neon/40",
    },
    purple: {
      panel: "glass-panel-purple hover:border-purple-neon/40",
      text: "text-purple-neon glow-text-purple",
      badge: "bg-purple-neon/5 border-purple-neon/20 text-purple-neon hover:bg-purple-neon/15 hover:border-purple-neon/40",
    },
    blue: {
      panel: "glass-panel-blue hover:border-blue-neon/40",
      text: "text-blue-neon glow-text-blue",
      badge: "bg-blue-neon/5 border-blue-neon/20 text-blue-neon hover:bg-blue-neon/15 hover:border-blue-neon/40",
    },
    emerald: {
      panel: "glass-panel bg-opacity-40 border-emerald-500/20 hover:border-emerald-500/40",
      text: "text-emerald-400 [text-shadow:0_0_10px_rgba(16,185,129,0.4)]",
      badge: "bg-emerald-500/5 border-emerald-500/20 text-emerald-400 hover:bg-emerald-500/15 hover:border-emerald-500/40",
    },
  };

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative min-h-screen w-full flex items-center justify-center py-24 px-4 md:px-8 border-b border-gray-900/60 overflow-hidden bg-dark-space/10"
    >
      {/* Visual backdrop decorations */}
      <div className="absolute top-1/3 right-12 w-[450px] h-[450px] rounded-full bg-cyan-neon/5 blur-[130px] pointer-events-none select-none" />
      <div className="absolute bottom-1/3 left-12 w-[450px] h-[450px] rounded-full bg-purple-neon/5 blur-[130px] pointer-events-none select-none" />

      {/* Futuristic scanning circle element */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full border border-gray-900/40 pointer-events-none select-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-dashed border-gray-900/20 pointer-events-none select-none" />

      <div className="w-full max-w-6xl mx-auto z-10 relative">
        {/* Section Heading */}
        <div className="flex flex-col items-center mb-16 text-center">
          <span className="text-[10px] text-purple-neon font-mono tracking-widest uppercase mb-2 block">
            SKILLS_INVENTORY
          </span>
          <h2 className="text-3xl md:text-5xl font-black tracking-tight text-white select-none">
            ZERO-G <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-neon to-cyan-neon">SKILLS</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-purple-neon to-cyan-neon mt-4 rounded-full" />
        </div>

        {/* Orbit Grid containing the drifting capsules */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative min-h-[500px]">
          {categories.map((category, index) => {
            const float = floatCards[index];
            const theme = themeClasses[category.color];
            
            return (
              <motion.div
                key={category.title}
                ref={float.ref}
                style={float.style}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.15, ease: "easeOut" }}
                className={`p-8 rounded-3xl transition-all duration-300 ${theme.panel} flex flex-col gap-6`}
              >
                {/* Category Header */}
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-2xl bg-gray-900/50 flex items-center justify-center border border-gray-800/80 ${theme.text}`}>
                    {category.icon}
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-white font-mono tracking-tight">
                      {category.title}
                    </h3>
                    <span className="text-[9px] font-mono text-gray-500 tracking-wider">
                      CAPSULE_ID: 0{index + 1}
                    </span>
                  </div>
                </div>

                <hr className="border-gray-800/60" />

                {/* Skills Pills */}
                <div className="flex flex-wrap gap-2.5">
                  {category.skills.map((skill) => (
                    <motion.div
                      key={skill}
                      whileHover={{ scale: 1.03, y: -0.5 }}
                      transition={{ type: "spring", stiffness: 400, damping: 10 }}
                      className={`px-4 py-2 rounded-xl text-xs font-semibold font-mono tracking-wide border cursor-pointer select-none transition-all duration-300 flex items-center gap-1.5 ${theme.badge}`}
                    >
                      <Binary className="w-3 h-3 opacity-60" />
                      {skill}
                    </motion.div>
                  ))}
                </div>

                {/* Subtitle Telemetry */}
                <div className="flex items-center justify-between text-[9px] font-mono text-gray-600 mt-2 select-none">
                  <span>ORBIT: COMPLETED</span>
                  <span>DRIFT_SPEED: {(1.5 - (index * 0.2)).toFixed(2)} m/s</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
