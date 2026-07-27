"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Zero-G Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Achievements", href: "#achievements" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Track scrolling to adjust navbar visual depth
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Intersection Observer to update active navigation links
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: "-20% 0px -60% 0px", // triggers when section is in middle of viewport
      threshold: 0.1,
    };

    const handleIntersection = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersection, observerOptions);

    navLinks.forEach((link) => {
      const el = document.querySelector(link.href);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleLinkClick = (href: string) => {
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      {/* Navbar Container */}
      <motion.header
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="fixed top-0 left-0 w-full z-50 px-4 py-4 md:py-6 flex justify-center pointer-events-none"
      >
        <nav
          className={`flex items-center justify-between w-full max-w-5xl px-4 md:px-8 py-3 rounded-full pointer-events-auto transition-all duration-300 ${
            scrolled
              ? "glass-panel-cyan bg-opacity-80 shadow-[0_8px_32px_0_rgba(6,182,212,0.15)] backdrop-blur-lg"
              : "glass-panel bg-opacity-30 backdrop-blur-md"
          }`}
        >
          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick("#home");
            }}
            className="flex items-center gap-2 group font-semibold text-lg tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-cyan-neon via-blue-neon to-purple-neon select-none"
          >
            <span className="text-white group-hover:text-cyan-neon transition-colors duration-300 font-bold font-mono">
              &lt;
            </span>
            BP
            <span className="text-white group-hover:text-purple-neon transition-colors duration-300 font-bold font-mono">
              /&gt;
            </span>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.substring(1);
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.href);
                  }}
                  className={`relative px-4 py-1.5 rounded-full text-sm font-medium transition-colors duration-300 ${
                    isActive ? "text-cyan-neon" : "text-gray-400 hover:text-white"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavBackground"
                      className="absolute inset-0 bg-cyan-neon/10 border border-cyan-neon/20 rounded-full"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  {link.name}
                </a>
              );
            })}
          </div>

          {/* Connect Button */}
          <div className="hidden md:flex items-center">
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick("#contact");
              }}
              className="group flex items-center gap-1.5 text-xs font-semibold px-4 py-2 rounded-full border border-cyan-neon/30 bg-cyan-neon/5 text-cyan-neon hover:bg-cyan-neon/20 hover:border-cyan-neon/60 transition-all duration-300 select-none shadow-[0_0_10px_rgba(6,182,212,0.1)]"
            >
              Connect
              <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-1.5 rounded-full border border-gray-700/50 bg-gray-900/40 text-gray-400 hover:text-white hover:border-gray-500 transition-all"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed top-20 left-4 right-4 z-40 md:hidden glass-panel-cyan p-6 rounded-3xl flex flex-col gap-4 shadow-2xl"
          >
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => {
                const isActive = activeSection === link.href.substring(1);
                return (
                  <button
                    key={link.name}
                    onClick={() => handleLinkClick(link.href)}
                    className={`w-full text-left px-4 py-3 rounded-xl text-base font-semibold transition-all duration-300 flex items-center justify-between ${
                      isActive
                        ? "bg-cyan-neon/10 border-l-4 border-cyan-neon text-cyan-neon"
                        : "text-gray-400 hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    <span>{link.name}</span>
                    {isActive && <div className="w-1.5 h-1.5 rounded-full bg-cyan-neon animate-pulse" />}
                  </button>
                );
              })}
            </div>
            <hr className="border-gray-800/80 my-1" />
            <button
              onClick={() => handleLinkClick("#contact")}
              className="w-full py-3 rounded-xl font-bold bg-gradient-to-r from-cyan-neon to-blue-neon text-white text-center hover:shadow-[0_0_20px_rgba(6,182,212,0.4)] transition-all"
            >
              Contact Me
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
