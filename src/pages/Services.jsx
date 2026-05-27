// src/pages/Services.jsx
import React from 'react';
import { Box, Layers, Cpu, Mail, Globe, Sparkles, ArrowUpRight } from 'lucide-react';

function Services() {
  const specializedServices = [
    {
      title: "3D Immersive Landing Pages",
      desc: "High-end, hardware-accelerated marketing engines utilizing Three.js and React Three Fiber. We craft spatial interactive web experiences that maximize brand authority and engagement.",
      icon: <Box className="w-5 h-5" />,
      tag: "WebGL & Spatial Design"
    },
    {
      title: "Premium Conversion Sites",
      desc: "Flawlessly polished, ultra-clean landing layouts optimized for premium consumer retention. Built with pixel-perfect layouts, buttery micro-animations, and striking typographic hierarchies.",
      icon: <Layers className="w-5 h-5" />,
      tag: "High-End UX/UI"
    },
    {
      title: "Full-Stack Web Architectures",
      desc: "Robust backend system design coupled with highly dynamic frontend frameworks. Secure database modeling, blazing-fast API configurations, and custom content dashboards built to scale endlessly.",
      icon: <Cpu className="w-5 h-5" />,
      tag: "Frontend + Backend"
    }
  ];

  return (
    <section className="bg-slate-950 pt-40 pb-24 min-h-screen relative overflow-hidden">
      {/* Structural ambient styling glow */}
      <div className="absolute top-1/4 -right-20 w-96 h-96 bg-slate-800/10 blur-3xl rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        
        {/* Header Block */}
        <div className="mb-16">
          <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-slate-500 mb-2 block">
            Capabilities Matrix
          </span>
          <h1 className="text-4xl md:text-5xl font-black text-white tracking-tight leading-none">
            WHAT WE DEPLOY<span className="text-slate-600">.</span>
          </h1>
        </div>

        {/* Master Layout: 2-Column Bento Set */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* ================= LEFT SIDE: PREMIUM SERVICES LIST (8 Cols) ================= */}
          <div className="lg:col-span-8 space-y-6">
            {specializedServices.map((service, index) => (
              <div 
                key={index} 
                className="bg-slate-900/20 border border-slate-900/80 rounded-[2rem] p-8 flex flex-col sm:flex-row gap-6 items-start hover:border-slate-800/80 hover:bg-slate-900/40 transition-all duration-300 group"
              >
                {/* Icon Shell */}
                <div className="p-4 bg-slate-950 border border-slate-900 rounded-2xl text-slate-400 group-hover:text-white group-hover:border-slate-700 transition-all duration-300 shrink-0">
                  {service.icon}
                </div>

                {/* Text Block */}
                <div className="space-y-2 flex-grow">
                  <div className="flex items-center justify-between">
                    <span className="text-[9px] font-bold uppercase tracking-wider text-slate-500 bg-slate-900/80 border border-slate-800 px-2.5 py-0.5 rounded-md">
                      {service.tag}
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-slate-600 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </div>
                  <h3 className="text-xl font-bold text-white tracking-tight pt-1">
                    {service.title}
                  </h3>
                  <p className="text-sm text-slate-400 leading-relaxed font-medium">
                    {service.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* ================= RIGHT SIDE: INTERACTIVE BRAND CARD (4 Cols) ================= */}
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <div className="bg-[#030712] border border-slate-900 rounded-[2.5rem] p-8 flex flex-col justify-between min-h-[440px] relative overflow-hidden shadow-2xl group">
              
              {/* Card Geometric Top Accent Glow */}
              <div className="absolute -top-12 -right-12 w-40 h-40 bg-gradient-to-br from-slate-600/10 to-transparent blur-2xl rounded-full pointer-events-none"></div>
              
              {/* Card Top: Branding Header */}
              <div>
                <div className="flex justify-between items-start mb-8">
                  <div>
                    <h2 className="text-xl font-black tracking-widest text-white leading-none">
                      PROMAXE<span className="text-slate-600">.IN</span>
                    </h2>
                    <span className="text-[9px] font-mono text-slate-500 tracking-wider block mt-1.5">
                      DIGITAL AGENCY HIERARCHY
                    </span>
                  </div>
                  <div className="p-2.5 bg-slate-900 border border-slate-800 rounded-xl text-slate-400">
                    <Sparkles className="w-4 h-4 animate-pulse" />
                  </div>
                </div>

                {/* Card Middle: Core Mission Statement */}
                <div className="space-y-4 pt-2">
                  <p className="text-sm text-slate-300 font-medium leading-relaxed">
                    "We transform conventional corporate layouts into high-retention spatial 3D landscapes."
                  </p>
                  <div className="h-[1px] w-full bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900"></div>
                </div>

                {/* Card Metadata Meta-points */}
                <div className="space-y-2.5 mt-6 text-[11px] font-medium text-slate-400">
                  <div className="flex items-center gap-2">
                    <Globe className="w-3.5 h-3.5 text-slate-600" />
                    <span>Global Deployment Available</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail className="w-3.5 h-3.5 text-slate-600" />
                    <span className="font-mono">contact@promaxe.in</span>
                  </div>
                </div>
              </div>

              {/* Card Bottom: Quick-Action Connect CTA Trigger */}
              <div className="mt-8 pt-4">
                <a 
                  href="mailto:contact@promaxe.in" 
                  className="w-full inline-flex items-center justify-between px-6 py-4 bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 text-white font-bold text-xs uppercase tracking-widest rounded-2xl transition-all duration-300 group/btn"
                >
                  <span>Lock in a Project</span>
                  <div className="p-1 bg-slate-950 border border-slate-800 rounded-lg text-slate-400 group-hover/btn:text-white transition">
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </div>
                </a>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

export default Services;