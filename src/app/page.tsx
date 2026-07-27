"use client";

import React, { useEffect } from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "../components/About";
import Skills from "../components/Skills";
import Projects from "../components/Projects";
import Achievements from "../components/Achievements";
import Contact from "../components/Contact";

export default function Home() {
  // Let's implement a custom title bar telemetry log in the developer console
  // that runs once on mount, as a nice futuristic easter egg.
  useEffect(() => {
    console.log(
      "%c[SYS_INFO]: Boni Pavan Zero-Gravity Core Loaded successfully.",
      "color: #06b6d4; font-weight: bold; font-size: 12px; text-shadow: 0 0 5px rgba(6,182,212,0.5)"
    );
    console.log(
      "%c[SYS_INFO]: Gravity coefficient set to: 0.00 m/s²",
      "color: #a855f7; font-weight: bold; font-size: 12px; text-shadow: 0 0 5px rgba(168,85,247,0.5)"
    );
  }, []);

  return (
    <div className="relative min-h-screen w-full bg-dark-space text-gray-200 overflow-x-hidden selection:bg-purple-neon/30 selection:text-white">
      {/* HUD Pill Navbar */}
      <Navbar />

      {/* Main content grid sections */}
      <main className="w-full flex flex-col relative">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Achievements />
        <Contact />
      </main>
    </div>
  );
}
