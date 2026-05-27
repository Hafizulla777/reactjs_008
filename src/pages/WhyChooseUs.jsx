// src/pages/WhyChooseUs.jsx
import React from 'react';
import { Cpu, Code2, Zap, HardDrive, ShieldCheck, ArrowUpRight } from 'lucide-react';

function WhyChooseUs() {
  const pillars = [
    {
      icon: <Cpu className="w-5 h-5 text-slate-300" />,
      title: "60 FPS Render Optimization",
      desc: "We calculate device GPU render cycles down to the millisecond. By bypassing heavy overhead libraries and utilizing raw WebGL and native React Three Fiber matrices, your 3D spatial landing pages run smoothly at a native 60 frames per second on both mobile devices and enterprise displays.",
      badge: "Spatial Math Architecture"
    },
    {
      icon: <Code2 className="w-5 h-5 text-slate-300" />,
      title: "Atomic, Zero-Warning Code bases",
      desc: "Our production code is meticulously audited using strict linting configurations to completely eliminate memory leaks. Built using scalable atomic components and highly standardized, optimized Tailwind structures, your interface is light, secure, and incredibly straightforward for internal teams to scale.",
      badge: "Enterprise Quality Systems"
    },
    {
      icon: <Zap className="w-5 h-5 text-slate-300" />,
      title: "Engineered for Global Retention",
      desc: "A beautiful application is useless if users bounce while waiting for it to load. We systematically tune your application's Core Web Vitals to hit near-perfect 100% scores, delivering instantaneous global load times that protect user retention and maximize conversion rates.",
      badge: "Performance Engineering"
    }
  ];

  return (
    <section className="bg-slate-950 pt-40 pb-24 min-h-screen relative overflow-hidden">
      {/* Structural technical matrix grid overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_40%_at_50%_10%,#000_50%,transparent_100%)] opacity-40 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        
        {/* Header Block */}
        <div className="mb-16">
          <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-slate-500 mb-2 block">
            The Competitive Edge
          </span>
          <h1 className="text-4xl md:text-5xl font-black text-white tracking-tight leading-none">
            ENGINEERED ADVANTAGE<span className="text-slate-600">.</span>
          </h1>
        </div>

        {/* Master Bento Grid Matrix */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* ================= LEFT SIDE: PRIMARY VALUE CARD (7 Cols) ================= */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            {/* Main Spotlight Card */}
            <div className="bg-[#030712] border border-slate-900 rounded-[2.5rem] p-8 md:p-10 flex flex-col justify-between flex-1 relative overflow-hidden shadow-2xl group">
              <div className="absolute -top-12 -left-12 w-48 h-48 bg-slate-700/5 blur-3xl rounded-full pointer-events-none"></div>
              
              <div>
                <div className="flex justify-between items-center mb-8">
                  <span className="text-[9px] font-bold uppercase tracking-wider text-slate-400 bg-slate-900 border border-slate-800 px-3 py-1 rounded-md">
                    {pillars[0].badge}
                  </span>
                  <div className="p-3 bg-slate-950 border border-slate-900 rounded-xl">
                    {pillars[0].icon}
                  </div>
                </div>

                <h3 className="text-2xl font-bold text-white tracking-tight mb-4">
                  {pillars[0].title}
                </h3>
                <p className="text-slate-400 text-sm md:text-base leading-relaxed font-medium">
                  {pillars[0].desc}
                </p>
              </div>

              <div className="pt-8 mt-8 border-t border-slate-900 flex items-center justify-between text-[11px] font-mono text-slate-500">
                <span>MATHEMATICAL ALIGNMENT MATRIX</span>
                <span className="text-white font-bold bg-slate-900 px-2.5 py-0.5 rounded-md border border-slate-800/80">60 FPS STATIC</span>
              </div>
            </div>

            {/* Micro Utility Card */}
            <div className="bg-slate-900/20 border border-slate-900/60 rounded-3xl p-6 flex items-center gap-4 backdrop-blur-sm">
              <div className="p-3 bg-slate-950 border border-slate-900 rounded-xl text-slate-400 shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-white">Military Grade Code Compliance</h4>
                <p className="text-xs text-slate-400 mt-0.5 font-medium">Strict ESLint control rules guarantee that no unsanitized state loops ever compromise interface runtime integrity.</p>
              </div>
            </div>
          </div>

          {/* ================= RIGHT SIDE: SECONDARY DUAL BLOCK (5 Cols) ================= */}
          <div className="lg:col-span-5 flex flex-col gap-6 justify-between">
            {pillars.slice(1).map((pillar, index) => (
              <div 
                key={index} 
                className="bg-slate-900/20 border border-slate-900/80 rounded-[2rem] p-8 flex flex-col justify-between flex-1 backdrop-blur-sm hover:border-slate-800/80 hover:bg-slate-900/40 transition-all duration-300 group"
              >
                <div>
                  <div className="flex justify-between items-center mb-6">
                    <span className="text-[9px] font-bold uppercase tracking-wider text-slate-500">
                      {pillar.badge}
                    </span>
                    <div className="p-2.5 bg-slate-950 border border-slate-900 group-hover:border-slate-800 rounded-xl transition-colors">
                      {pillar.icon}
                    </div>
                  </div>

                  <h3 className="text-lg font-bold text-white tracking-tight mb-3">
                    {pillar.title}
                  </h3>
                  <p className="text-slate-400 text-xs md:text-sm leading-relaxed font-medium">
                    {pillar.desc}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-slate-900/60 flex items-center justify-between text-[10px] font-mono text-slate-600">
                  <span>SPECIFICATION CHECK OK</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all text-slate-400" />
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}

export default WhyChooseUs;