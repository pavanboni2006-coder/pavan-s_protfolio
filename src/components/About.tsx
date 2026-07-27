"use client";

import React, { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { MapPin, Cpu, Trophy, Terminal, Code2, Rocket } from "lucide-react";
import { useZeroGravity } from "../hooks/useZeroGravity";
import Image from "next/image";

// Smooth count-up counter component
interface CounterProps {
  value: number;
  suffix?: string;
}

function Counter({ value, suffix = "" }: CounterProps) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const end = value;
    const duration = 2.0; // 2 seconds
    const totalFrames = Math.round(duration * 60);
    let frame = 0;

    const counter = setInterval(() => {
      frame++;
      const progress = frame / totalFrames;
      // Ease out quad
      const current = Math.round(end * (1 - (1 - progress) * (1 - progress)));
      setCount(current);

      if (frame >= totalFrames) {
        clearInterval(counter);
        setCount(end);
      }
    }, 1000 / 60);

    return () => clearInterval(counter);
  }, [isInView, value]);

  return <span ref={ref}>{count}{suffix}</span>;
}

export default function About() {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const isSectionInView = useInView(sectionRef, { once: true, margin: "-100px" });

  // Zero-Gravity floating hooks for information cards
  const floatCard1 = useZeroGravity({ bobRange: 12, bobSpeed: 0.9, repelForce: 10, repelRadius: 180 });
  const floatCard2 = useZeroGravity({ bobRange: 16, bobSpeed: 0.7, repelForce: 12, repelRadius: 180 });
  const floatCard3 = useZeroGravity({ bobRange: 14, bobSpeed: 1.1, repelForce: 8, repelRadius: 180 });

  // Zero-Gravity hooks for stats
  const stat1 = useZeroGravity({ bobRange: 8, bobSpeed: 1.2, repelForce: 8, repelRadius: 150 });
  const stat2 = useZeroGravity({ bobRange: 10, bobSpeed: 0.8, repelForce: 10, repelRadius: 150 });
  const stat3 = useZeroGravity({ bobRange: 7, bobSpeed: 1.4, repelForce: 6, repelRadius: 150 });
  const stat4 = useZeroGravity({ bobRange: 9, bobSpeed: 1.0, repelForce: 9, repelRadius: 150 });

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative min-h-screen w-full flex items-center justify-center py-24 px-4 md:px-8 border-b border-gray-900/60 overflow-hidden bg-dark-space/20"
    >
      {/* Background decoration */}
      <div className="absolute top-1/4 left-10 w-96 h-96 rounded-full bg-purple-neon/5 blur-[120px] pointer-events-none select-none" />
      <div className="absolute bottom-1/4 right-10 w-96 h-96 rounded-full bg-cyan-neon/5 blur-[120px] pointer-events-none select-none" />

      <div className="w-full max-w-6xl mx-auto z-10 relative">
        {/* Section Heading */}
        <div className="flex flex-col items-center mb-16 text-center">
          <span className="text-[10px] text-cyan-neon font-mono tracking-widest uppercase mb-2 block">
            IDENTITY_PROFILE
          </span>
          <h2 className="text-3xl md:text-5xl font-black tracking-tight text-white select-none">
            ABOUT <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-neon to-purple-neon">SYSTEM</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-neon to-purple-neon mt-4 rounded-full" />
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left: Futuristic Radar / HUD Avatar Graphic with Holographic Profile Image */}
          <div className="lg:col-span-4 flex justify-center relative select-none group">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={isSectionInView ? { scale: 1, opacity: 1 } : {}}
              transition={{ duration: 1, ease: "easeOut" }}
              className="relative w-64 h-64 md:w-80 md:h-80 flex items-center justify-center rounded-full border border-gray-800 bg-gray-900/10 backdrop-blur-sm"
            >
              {/* Outer floating tech rings rotating in opposite directions */}
              <div className="absolute inset-0 rounded-full border border-dashed border-cyan-neon/15 animate-[spin_80s_linear_infinite]" />
              <div className="absolute inset-3 rounded-full border border-double border-purple-neon/20 animate-[spin_40s_linear_reverse_infinite]" />
              <div className="absolute inset-6 rounded-full border border-cyan-neon/25 animate-[spin_20s_linear_infinite]" />
              
              {/* Holographic scanner laser sweep */}
              <div className="absolute w-[90%] h-[90%] rounded-full border border-gray-800/40 overflow-hidden flex items-center justify-center bg-gray-950/20">
                {/* Profile Photo */}
                <div className="relative w-[92%] h-[92%] rounded-full overflow-hidden border border-cyan-neon/30 shadow-[0_0_20px_rgba(6,182,212,0.15)] bg-gray-950">
                  <Image
                    src="/profile.jpg"
                    alt="Boni Pavan"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500 brightness-95 saturate-110 filter"
                    sizes="(max-width: 768px) 220px, 280px"
                  />
                  
                  {/* Holographic matrix scan layer */}
                  <div className="absolute inset-0 bg-[radial-gradient(rgba(6,182,212,0.06)_1px,transparent_1px)] bg-[size:10px_10px] pointer-events-none" />
                  
                  {/* Sweeping scanline */}
                  <div className="absolute inset-x-0 h-1 bg-cyan-neon/20 shadow-[0_0_8px_rgba(6,182,212,0.4)] animate-[scanline_6s_linear_infinite] pointer-events-none" />
                  
                  {/* Outer edge shade vignette */}
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-space/50 via-transparent to-dark-space/20 pointer-events-none" />
                </div>
              </div>

              {/* Central Core telemetry labels */}
              <span className="absolute top-4 left-4 text-[9px] font-mono text-gray-500 tracking-wider">
                SYS_LOC: 16.506°N
              </span>
              <span className="absolute bottom-4 right-4 text-[9px] font-mono text-gray-500 tracking-wider">
                PAYLOAD: ACTIVE
              </span>
            </motion.div>
          </div>

          {/* Right: Floating Info & Stats Cards */}
          <div className="lg:col-span-8 flex flex-col gap-8">
            
            {/* Info Cards Row */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
              
              {/* Info Card 1 */}
              <div
                ref={floatCard1.ref}
                style={floatCard1.style}
                className="glass-panel-cyan p-6 rounded-2xl flex flex-col gap-3 group hover:border-cyan-neon/40 transition-colors duration-300"
              >
                <div className="w-10 h-10 rounded-xl bg-cyan-neon/5 flex items-center justify-center border border-cyan-neon/25">
                  <Code2 className="w-5 h-5 text-cyan-neon" />
                </div>
                <h3 className="font-bold text-lg text-white font-mono">B.Tech IT Student</h3>
                <p className="text-gray-400 text-xs leading-relaxed">
                  Currently pursuing B.Tech in Information Technology. Enthusiastic about creating interactive systems and studying data engineering.
                </p>
              </div>

              {/* Info Card 2 */}
              <div
                ref={floatCard2.ref}
                style={floatCard2.style}
                className="glass-panel-purple p-6 rounded-2xl flex flex-col gap-3 group hover:border-purple-neon/40 transition-colors duration-300"
              >
                <div className="w-10 h-10 rounded-xl bg-purple-neon/5 flex items-center justify-center border border-purple-neon/25">
                  <MapPin className="w-5 h-5 text-purple-neon" />
                </div>
                <h3 className="font-bold text-lg text-white font-mono">Vijayawada, AP</h3>
                <p className="text-gray-400 text-xs leading-relaxed">
                  Based in Vijayawada, Andhra Pradesh, India. Adapting to modern engineering paradigms in a completely decentralized workspace.
                </p>
              </div>

              {/* Info Card 3 */}
              <div
                ref={floatCard3.ref}
                style={floatCard3.style}
                className="glass-panel-blue p-6 rounded-2xl flex flex-col gap-3 group hover:border-blue-neon/40 transition-colors duration-300"
              >
                <div className="w-10 h-10 rounded-xl bg-blue-neon/5 flex items-center justify-center border border-blue-neon/25">
                  <Cpu className="w-5 h-5 text-blue-neon" />
                </div>
                <h3 className="font-bold text-lg text-white font-mono">Problem Solver</h3>
                <p className="text-gray-400 text-xs leading-relaxed">
                  Passionate about solving complex challenges. An active hackathon builder always finding optimal solutions for modern problems.
                </p>
              </div>
            </div>

            {/* Counter Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
              
              {/* Stat 1 */}
              <div
                ref={stat1.ref}
                style={stat1.style}
                className="glass-panel p-5 rounded-2xl text-center border-gray-800/80 hover:border-cyan-neon/30 transition-colors"
              >
                <Rocket className="w-5 h-5 mx-auto mb-2 text-cyan-neon animate-pulse" />
                <h4 className="text-3xl font-black text-white font-mono tracking-tight">
                  <Counter value={10} suffix="+" />
                </h4>
                <p className="text-gray-500 text-[10px] uppercase tracking-wider font-semibold mt-1">
                  Projects Completed
                </p>
              </div>

              {/* Stat 2 */}
              <div
                ref={stat2.ref}
                style={stat2.style}
                className="glass-panel p-5 rounded-2xl text-center border-gray-800/80 hover:border-purple-neon/30 transition-colors"
              >
                <Terminal className="w-5 h-5 mx-auto mb-2 text-purple-neon" />
                <h4 className="text-3xl font-black text-white font-mono tracking-tight">
                  <Counter value={3} suffix="+" />
                </h4>
                <p className="text-gray-500 text-[10px] uppercase tracking-wider font-semibold mt-1">
                  Hackathons
                </p>
              </div>

              {/* Stat 3 */}
              <div
                ref={stat3.ref}
                style={stat3.style}
                className="glass-panel p-5 rounded-2xl text-center border-gray-800/80 hover:border-cyan-neon/30 transition-colors"
              >
                <Trophy className="w-5 h-5 mx-auto mb-2 text-cyan-neon" />
                <h4 className="text-3xl font-black text-white font-mono tracking-tight">
                  <Counter value={3} />
                </h4>
                <p className="text-gray-500 text-[10px] uppercase tracking-wider font-semibold mt-1">
                  Awards
                </p>
              </div>

              {/* Stat 4 */}
              <div
                ref={stat4.ref}
                style={stat4.style}
                className="glass-panel p-5 rounded-2xl text-center border-gray-800/80 hover:border-purple-neon/30 transition-colors"
              >
                <Code2 className="w-5 h-5 mx-auto mb-2 text-purple-neon" />
                <h4 className="text-3xl font-black text-white font-mono tracking-tight">
                  <Counter value={200} suffix="+" />
                </h4>
                <p className="text-gray-500 text-[10px] uppercase tracking-wider font-semibold mt-1">
                  DSA Problems
                </p>
              </div>

            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
