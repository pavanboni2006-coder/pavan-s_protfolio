"use client";

import React, { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Phone, MapPin, Send, Cpu } from "lucide-react";
import MagneticButton from "./MagneticButton";
import { useZeroGravity } from "../hooks/useZeroGravity";

export default function Contact() {
  const formRef = useRef<HTMLFormElement | null>(null);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "connecting" | "transmitting" | "success" | "error">("idle");
  const [consoleLog, setConsoleLog] = useState<string[]>([]);

  // Zero-G float hooks
  const floatForm = useZeroGravity({ bobRange: 10, bobSpeed: 0.9, repelForce: 8, repelRadius: 160 });
  const floatDetails = useZeroGravity({ bobRange: 14, bobSpeed: 0.8, repelForce: 10, repelRadius: 160 });

  const addLogLine = (line: string, delay: number) => {
    return new Promise<void>((resolve) => {
      setTimeout(() => {
        setConsoleLog((prev) => [...prev, `[SYS]: ${line}`]);
        resolve();
      }, delay);
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      alert("System status: Missing transmission payloads.");
      return;
    }

    setStatus("connecting");
    setConsoleLog([]);
    
    await addLogLine("Establishing secure quantum channel...", 100);
    await addLogLine("Connecting to bonipavan.dev gateway...", 400);
    
    setStatus("transmitting");
    await addLogLine("Packetizing form metadata...", 300);
    await addLogLine("Encrypting payload with AES-256...", 500);
    await addLogLine("Routing packets via Vijayawada Nodes...", 400);
    
    setStatus("success");
    await addLogLine("Transmission success! Status code: 200 OK.", 300);
    await addLogLine("Uplink terminal closed.", 200);

    setFormData({ name: "", email: "", message: "" });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <section
      id="contact"
      className="relative min-h-screen w-full flex flex-col justify-between py-24 px-4 md:px-8 overflow-hidden bg-dark-space"
    >
      {/* Background neon blobs */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-cyan-neon/5 blur-[140px] pointer-events-none select-none" />

      {/* Main Container */}
      <div className="w-full max-w-6xl mx-auto flex-grow z-10 relative">
        {/* Section Heading */}
        <div className="flex flex-col items-center mb-16 text-center">
          <span className="text-[10px] text-purple-neon font-mono tracking-widest uppercase mb-2 block">
            SIGNAL_TERMINAL
          </span>
          <h2 className="text-3xl md:text-5xl font-black tracking-tight text-white select-none">
            GET IN <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-neon to-cyan-neon">TOUCH</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-purple-neon to-cyan-neon mt-4 rounded-full" />
        </div>

        {/* Form and Details Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Panel: Contact Details */}
          <div ref={floatDetails.ref} style={floatDetails.style} className="lg:col-span-5 flex flex-col gap-6">
            
            <div className="glass-panel-purple p-8 rounded-3xl space-y-6">
              <h3 className="text-xl font-bold font-mono text-white tracking-tight border-b border-gray-900/60 pb-3">
                METADATA_HOST
              </h3>

              <div className="space-y-4">
                {/* Email Address */}
                <div className="flex items-center gap-4 group">
                  <div className="w-10 h-10 rounded-xl bg-purple-neon/5 flex items-center justify-center border border-purple-neon/20 group-hover:border-purple-neon/60 transition-colors">
                    <Mail className="w-4 h-4 text-purple-neon" />
                  </div>
                  <div>
                    <span className="block text-[10px] font-mono text-gray-500 uppercase tracking-widest">
                      Secure Mail
                    </span>
                    <a href="mailto:pavanboni2006@gmail.com" className="text-gray-300 hover:text-white transition-colors text-sm font-medium">
                      pavanboni2006@gmail.com
                    </a>
                  </div>
                </div>

                {/* Phone Call */}
                <div className="flex items-center gap-4 group">
                  <div className="w-10 h-10 rounded-xl bg-cyan-neon/5 flex items-center justify-center border border-cyan-neon/20 group-hover:border-cyan-neon/60 transition-colors">
                    <Phone className="w-4 h-4 text-cyan-neon" />
                  </div>
                  <div>
                    <span className="block text-[10px] font-mono text-gray-500 uppercase tracking-widest">
                      Comms Node
                    </span>
                    <a href="tel:+919347805071" className="text-gray-300 hover:text-white transition-colors text-sm font-medium">
                      +91 93478 05071
                    </a>
                  </div>
                </div>

                {/* Geolocations */}
                <div className="flex items-center gap-4 group">
                  <div className="w-10 h-10 rounded-xl bg-blue-neon/5 flex items-center justify-center border border-blue-neon/20 group-hover:border-blue-neon/60 transition-colors">
                    <MapPin className="w-4 h-4 text-blue-neon" />
                  </div>
                  <div>
                    <span className="block text-[10px] font-mono text-gray-500 uppercase tracking-widest">
                      Base Coordinates
                    </span>
                    <span className="text-gray-300 text-sm font-medium">
                      Vijayawada, Andhra Pradesh, India
                    </span>
                  </div>
                </div>
              </div>

              {/* Encryption Banner */}
              <div className="flex items-start gap-3 p-4 rounded-2xl bg-gray-950/50 border border-gray-900/60 select-none">
                <Cpu className="w-5 h-5 text-purple-neon flex-shrink-0 animate-pulse mt-0.5" />
                <p className="text-[10px] text-gray-500 leading-relaxed font-mono">
                  All signal packages routed from this terminal are encrypted with zero-G tunneling protocols. Transmission latencies vary between 5-15ms.
                </p>
              </div>
            </div>

          </div>

          {/* Right Panel: Futuristic Console Form */}
          <div ref={floatForm.ref} style={floatForm.style} className="lg:col-span-7">
            <div className="glass-panel-cyan p-8 rounded-3xl flex flex-col gap-6 relative">
              
              <h3 className="text-xl font-bold font-mono text-white tracking-tight border-b border-gray-900/60 pb-3 flex items-center justify-between">
                <span>SIGNAL_UPLINK</span>
                <span className="text-[9px] font-mono text-cyan-neon font-normal border border-cyan-neon/30 px-2 py-0.5 rounded-full">
                  SECURE_TLS
                </span>
              </h3>

              {status === "idle" ? (
                <form ref={formRef} onSubmit={handleSubmit} className="flex flex-col gap-5">
                  {/* Name field */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="name" className="text-[10px] font-mono text-gray-400 uppercase tracking-wider">
                      Sender Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. John Doe"
                      className="px-4 py-3 rounded-xl border border-gray-800 bg-gray-950/40 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-cyan-neon focus:shadow-[0_0_10px_rgba(6,182,212,0.15)] transition-all font-mono"
                      required
                    />
                  </div>

                  {/* Email field */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="email" className="text-[10px] font-mono text-gray-400 uppercase tracking-wider">
                      Sender Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="e.g. sender@domain.com"
                      className="px-4 py-3 rounded-xl border border-gray-800 bg-gray-950/40 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-cyan-neon focus:shadow-[0_0_10px_rgba(6,182,212,0.15)] transition-all font-mono"
                      required
                    />
                  </div>

                  {/* Message field */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="message" className="text-[10px] font-mono text-gray-400 uppercase tracking-wider">
                      Transmission Payload
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Input message packets here..."
                      className="px-4 py-3 rounded-xl border border-gray-800 bg-gray-950/40 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-cyan-neon focus:shadow-[0_0_10px_rgba(6,182,212,0.15)] transition-all font-mono resize-none"
                      required
                    />
                  </div>

                  {/* Submit Button */}
                  <div className="flex justify-end pt-3">
                    <MagneticButton
                      type="submit"
                      className="px-6 py-3 rounded-xl font-bold bg-gradient-to-r from-cyan-neon to-blue-neon text-white flex items-center gap-2 group shadow-[0_0_15px_rgba(6,182,212,0.25)] hover:shadow-[0_0_25px_rgba(6,182,212,0.5)] border border-cyan-neon/20 hover:border-cyan-neon/60 transition-all duration-300 text-sm select-none"
                    >
                      Send Message
                      <Send className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </MagneticButton>
                  </div>
                </form>
              ) : (
                /* Holographic Console Upload logs screen */
                <div className="flex flex-col gap-5 p-5 rounded-2xl bg-gray-950 border border-gray-900/60 font-mono text-xs">
                  <div className="flex items-center justify-between border-b border-gray-900/80 pb-2">
                    <span className="text-[10px] text-cyan-neon animate-pulse flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-cyan-neon" />
                      UPLINK_TERMINAL_ONLINE
                    </span>
                    <span className="text-[9px] text-gray-500">
                      SYS_SECURE: AES_256
                    </span>
                  </div>
                  
                  <div className="min-h-[140px] max-h-[180px] overflow-y-auto space-y-1.5 text-gray-400 custom-scrollbar pr-2 select-text">
                    {consoleLog.map((line, idx) => (
                      <div key={idx} className="leading-relaxed">
                        {line}
                      </div>
                    ))}
                  </div>

                  {status === "success" && (
                    <div className="flex justify-between items-center pt-4 border-t border-gray-900/80 mt-2">
                      <span className="text-emerald-400 font-bold text-xs select-none glow-text-emerald">
                        TRANSMISSION SECURED
                      </span>
                      <MagneticButton
                        onClick={() => setStatus("idle")}
                        className="px-4 py-2 rounded-xl text-xs font-bold border border-cyan-neon/30 bg-cyan-neon/5 hover:bg-cyan-neon/15 text-cyan-neon hover:text-white transition-all duration-300"
                      >
                        Reset Console
                      </MagneticButton>
                    </div>
                  )}
                </div>
              )}

            </div>
          </div>

        </div>

      </div>

      {/* FOOTER SECTION */}
      <footer className="w-full max-w-6xl mx-auto border-t border-gray-900/60 mt-20 pt-8 pb-4 flex flex-col md:flex-row items-center justify-between gap-6 z-10 relative select-none">
        
        {/* Author notice */}
        <div className="flex flex-col gap-1 items-center md:items-start text-center md:text-left">
          <span className="text-xs font-mono font-medium text-gray-400">
            Designed & Developed by{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-neon to-purple-neon font-black">
              Boni Pavan
            </span>
          </span>
          <span className="text-[10px] font-mono text-gray-600">
            © {new Date().getFullYear()} BP_CORE_SYSTEM. All rights reserved.
          </span>
        </div>

        {/* Social connections */}
        <div className="flex items-center gap-3">
          {/* LinkedIn Link */}
          <MagneticButton
            onClick={() => window.open("https://www.linkedin.com/in/pavan-boni-29555638a?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app", "_blank")}
            className="w-10 h-10 rounded-xl bg-gray-900/30 hover:bg-purple-neon/10 border border-gray-800 hover:border-purple-neon/50 text-gray-400 hover:text-purple-neon flex items-center justify-center transition-all duration-300 shadow-[0_0_10px_rgba(0,0,0,0.2)]"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
          </MagneticButton>

          {/* GitHub Link */}
          <MagneticButton
            onClick={() => window.open("https://github.com/pavanboni2006-coder", "_blank")}
            className="w-10 h-10 rounded-xl bg-gray-900/30 hover:bg-cyan-neon/10 border border-gray-800 hover:border-cyan-neon/50 text-gray-400 hover:text-cyan-neon flex items-center justify-center transition-all duration-300 shadow-[0_0_10px_rgba(0,0,0,0.2)]"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
          </MagneticButton>
        </div>

      </footer>
    </section>
  );
}
