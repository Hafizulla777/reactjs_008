// src/pages/About.jsx
import React from 'react';
import { Terminal, Shield, Cpu, Activity } from 'lucide-react';

function About() {
  const metrics = [
    { label: "Rendering Precision", value: "60 FPS" },
    { label: "Core Web Vitals", value: "100%" },
    { label: "Global Deployments", value: "24/7" }
  ];

  const techStack = ["React", "Three.js", "R3F", "Tailwind", "Node.js", "WebGL"];

  return (
    <section className="bg-slate-950 pt-40 pb-24 min-h-screen relative overflow-hidden">
      {/* Dynamic ambient grid background element */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:5rem_5rem] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_30%,#000_60%,transparent_100%)] opacity-30 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        
        {/* Header Branding Block */}
        <div className="mb-16">
          <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-slate-500 mb-2 block">
            Studio Identity
          </span>
          <h1 className="text-4xl md:text-5xl font-black text-white tracking-tight leading-none">
            WE ARE PROMAXE<span className="text-slate-600">.</span>
          </h1>
        </div>

        {/* Master Content Split: 2-Column Bento Setup */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* ================= LEFT COLUMN: MANIFESTO & PHILOSOPHY (7 Cols) ================= */}
          <div className="lg:col-span-7 space-y-8">
            <div className="bg-slate-900/20 border border-slate-900/80 rounded-[2.5rem] p-8 md:p-10 backdrop-blur-sm space-y-6">
              <p className="text-white text-xl md:text-2xl font-bold tracking-tight leading-relaxed">
                We are a dedicated digital production studio architecturalizing high-end interactive ecosystems. We systematically bridge structural computer science with fine-art motion design.
              </p>
              
              <p className="text-slate-400 text-sm md:text-base leading-relaxed font-medium">
                At Promaxe, we don't build flat, uninspired templates. We engineer hardware-accelerated spatial architectures, premium presentation landing pages, and production-ready full-stack applications. Every pixel is calculated, every animation is optimized for native frame rates, and every system is built to scale globally.
              </p>
            </div>

            {/* Core Values Sub-Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-slate-900/20 border border-slate-900/60 rounded-3xl p-6 flex gap-4 items-start">
                <div className="p-2.5 bg-slate-950 border border-slate-900 rounded-xl text-slate-400 shrink-0">
                  <Cpu className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white mb-1">Spatial Engines</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">Utilizing WebGL layers to push visual web interactivity past classic viewport constraints.</p>
                </div>
              </div>

              <div className="bg-slate-900/20 border border-slate-900/60 rounded-3xl p-6 flex gap-4 items-start">
                <div className="p-2.5 bg-slate-950 border border-slate-900 rounded-xl text-slate-400 shrink-0">
                  <Shield className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white mb-1">Elite Infrastructure</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">Clean, highly modular, semantic code architectures that maximize speed and SEO retention.</p>
                </div>
              </div>
            </div>
          </div>

          {/* ================= RIGHT COLUMN: PERFORMANCE CARD & STACK BENTO (5 Cols) ================= */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* CARD A: Performance Metrics Container */}
            <div className="bg-[#030712] border border-slate-900 rounded-[2.5rem] p-8 relative overflow-hidden shadow-2xl group">
              <div className="absolute top-0 right-0 w-36 h-36 bg-slate-700/5 blur-2xl rounded-full pointer-events-none"></div>
              
              <div className="flex items-center gap-3 mb-8">
                <div className="p-2.5 bg-slate-900 border border-slate-800 rounded-xl text-slate-400">
                  <Activity className="w-4 h-4 text-emerald-500" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white leading-none">System Diagnostics</h3>
                  <span className="text-[9px] font-mono text-slate-500 tracking-wider block mt-1">REAL-TIME STANDARDS</span>
                </div>
              </div>

              {/* Metrics Loop */}
              <div className="space-y-4">
                {metrics.map((metric, i) => (
                  <div key={i} className="flex justify-between items-center border-b border-slate-900/80 pb-3 last:border-0 last:pb-0">
                    <span className="text-xs font-semibold text-slate-400">{metric.label}</span>
                    <span className="text-sm font-mono font-bold text-white bg-slate-900 border border-slate-800/60 px-2.5 py-0.5 rounded-lg">
                      {metric.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* CARD B: Production Tech Stack Box */}
            <div className="bg-slate-900/40 border border-slate-900/60 rounded-[2.5rem] p-8 backdrop-blur-sm">
              <div className="flex items-center gap-3 mb-5">
                <Terminal className="w-4 h-4 text-slate-500" />
                <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-slate-500 block">
                  Ecosystem Stack
                </span>
              </div>
              
              {/* Array Badges */}
              <div className="flex flex-wrap gap-2">
                {techStack.map((tech, i) => (
                  <span 
                    key={i} 
                    className="text-[11px] font-mono font-semibold text-slate-300 bg-slate-950 border border-slate-900 hover:border-slate-800 px-3 py-1.5 rounded-xl transition cursor-default"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default About;