"use client";

import React, { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform, useInView } from "framer-motion";
import { ExternalLink, Monitor, Layers, Radio, Globe } from "lucide-react";
import MagneticButton from "./MagneticButton";

interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  tech: string[];
  github: string;
  live: string;
  borderColor: string;
  glowColor: string;
}

const projects: Project[] = [
  {
    id: "proj-1",
    title: "Smart Complaint Management System",
    category: "Full Stack Development",
    description: "A comprehensive digital portal designed to handle, track, and resolve community complaints, featuring automated routing and status monitoring.",
    tech: ["Django", "MySQL", "Bootstrap", "Python", "SQL"],
    github: "https://github.com",
    live: "https://github.com",
    borderColor: "rgba(6, 182, 212, 0.15)",
    glowColor: "rgba(6, 182, 212, 0.25)",
  },
  {
    id: "proj-2",
    title: "Smart Study Planner",
    category: "AI & Web System",
    description: "An AI-guided scheduling system that tracks study hours, schedules topics dynamically based on complexity, and helps optimize prep time.",
    tech: ["React.js", "Flask", "SQLite", "Tailwind CSS", "Framer Motion"],
    github: "https://github.com",
    live: "https://github.com",
    borderColor: "rgba(168, 85, 247, 0.15)",
    glowColor: "rgba(168, 85, 247, 0.25)",
  },
  {
    id: "proj-3",
    title: "Smart India Hackathon Project",
    category: "Hackathon Prototype",
    description: "An innovative digital prototype addressing critical nation-wide problem statements, utilizing real-time data sync and advanced web stacks.",
    tech: ["Python", "HTML5/CSS3", "JavaScript", "REST APIs", "SQLite"],
    github: "https://github.com",
    live: "https://github.com",
    borderColor: "rgba(59, 130, 246, 0.15)",
    glowColor: "rgba(59, 130, 246, 0.25)",
  },
];

// Interactive 3D Tilt Card Wrapper Component
function ProjectCard({ project }: { project: Project }) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  
  // Motion values for coordinates
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Springs for smooth movement
  const springConfig = { stiffness: 150, damping: 18, mass: 0.2 };
  const xSpring = useSpring(x, springConfig);
  const ySpring = useSpring(y, springConfig);

  // Map coordinate bounds to rotation degrees
  const rotateX = useTransform(ySpring, [-0.5, 0.5], ["4deg", "-4deg"]);
  const rotateY = useTransform(xSpring, [-0.5, 0.5], ["-4deg", "4deg"]);

  // Track cursor position inside the card for glow-tracking
  const [hoverPosition, setHoverPosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;

    const { left, top, width, height } = card.getBoundingClientRect();
    const cursorX = e.clientX - left;
    const cursorY = e.clientY - top;

    // Set normalized values [-0.5, 0.5] for 3D tilt
    const normX = (cursorX / width) - 0.5;
    const normY = (cursorY / height) - 0.5;
    x.set(normX);
    y.set(normY);

    // Track coordinates relative to card for spotlight gradient overlay
    setHoverPosition({ x: cursorX, y: cursorY });
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      className="relative flex flex-col justify-between p-8 rounded-3xl transition-all duration-300 border bg-dark-card backdrop-blur-xl h-full select-none cursor-pointer group"
      animate={{
        borderColor: isHovered ? project.glowColor.replace("0.25", "0.4") : "rgba(255, 255, 255, 0.05)",
        y: isHovered ? -3 : 0,
      }}
    >
      {/* Dynamic Cursor Spotlight Overlay */}
      {isHovered && (
        <div
          className="absolute inset-0 rounded-3xl pointer-events-none transition-opacity duration-300"
          style={{
            background: `radial-gradient(400px circle at ${hoverPosition.x}px ${hoverPosition.y}px, ${project.glowColor}, transparent 80%)`,
          }}
        />
      )}

      {/* Main card contents */}
      <div style={{ transform: "translateZ(30px)" }} className="relative z-10 space-y-4">
        {/* Category & Status */}
        <div className="flex items-center justify-between text-xs font-mono">
          <span className="text-gray-500 font-medium uppercase tracking-wider">
            {project.category}
          </span>
          <span className="flex items-center gap-1.5 text-cyan-neon font-semibold">
            <Radio className="w-3 h-3 animate-pulse" />
            SYS_ONLINE
          </span>
        </div>

        {/* Title */}
        <h3 className="text-xl md:text-2xl font-black text-white leading-snug tracking-tight font-sans group-hover:text-cyan-neon transition-colors duration-300">
          {project.title}
        </h3>

        {/* Description */}
        <p className="text-gray-400 text-xs md:text-sm leading-relaxed font-light">
          {project.description}
        </p>

        {/* Tech tags list */}
        <div className="flex flex-wrap gap-1.5 pt-2">
          {project.tech.map((t) => (
            <span
              key={t}
              className="text-[10px] font-mono font-medium px-2.5 py-1 rounded-md border border-gray-800 bg-gray-900/40 text-gray-400 group-hover:border-gray-700/60 transition-colors"
            >
              {t}
            </span>
          ))}
        </div>
      </div>

      {/* Card Action Buttons (Links) */}
      <div
        style={{ transform: "translateZ(40px)" }}
        className="relative z-10 flex items-center justify-between mt-8 border-t border-gray-900/60 pt-6"
      >
        {/* GitHub repository link */}
        <MagneticButton
          onClick={() => window.open(project.github, "_blank")}
          className="flex items-center gap-1.5 text-xs font-semibold px-4 py-2.5 rounded-xl border border-gray-800 hover:border-gray-500 bg-gray-950/40 hover:bg-white/5 text-gray-400 hover:text-white transition-all duration-300"
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
          Codebase
        </MagneticButton>

        {/* Live deployment link */}
        <MagneticButton
          onClick={() => window.open(project.live, "_blank")}
          className="flex items-center gap-1.5 text-xs font-semibold px-4 py-2.5 rounded-xl border border-cyan-neon/30 bg-cyan-neon/5 hover:bg-cyan-neon/15 text-cyan-neon hover:border-cyan-neon/60 transition-all duration-300 shadow-[0_0_10px_rgba(6,182,212,0.05)]"
        >
          Launch Core
          <ExternalLink className="w-3.5 h-3.5" />
        </MagneticButton>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative min-h-screen w-full flex items-center justify-center py-24 px-4 md:px-8 border-b border-gray-900/60 overflow-hidden bg-dark-space/5"
    >
      {/* Parallax space background elements */}
      <div className="absolute top-1/3 left-10 w-[300px] h-[300px] rounded-full bg-cyan-neon/5 blur-[120px] pointer-events-none select-none" />
      <div className="absolute bottom-10 right-10 w-[400px] h-[400px] rounded-full bg-purple-neon/5 blur-[120px] pointer-events-none select-none" />

      {/* Layout coordinates grid line decoration */}
      <div className="absolute inset-x-0 top-1/2 h-[1px] bg-gradient-to-r from-transparent via-cyan-neon/10 to-transparent pointer-events-none" />

      <div className="w-full max-w-6xl mx-auto z-10 relative">
        {/* Section Heading */}
        <div className="flex flex-col items-center mb-20 text-center">
          <span className="text-[10px] text-cyan-neon font-mono tracking-widest uppercase mb-2 block">
            ZERO_G_PROJECTS
          </span>
          <h2 className="text-3xl md:text-5xl font-black tracking-tight text-white select-none">
            3D PROJECT <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-neon to-blue-neon">CANVAS</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-neon to-blue-neon mt-4 rounded-full" />
        </div>

        {/* 3D Tilt Cards Responsive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.2, ease: "easeOut" }}
            >
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
