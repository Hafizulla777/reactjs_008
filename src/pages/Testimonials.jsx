// src/pages/Testimonials.jsx
import React from 'react';
import { Quote, Sparkles, Target, Database } from 'lucide-react';

function Testimonials() {
  const heroReview = {
    quote: "Promaxe completely shattered our expectations. They took our conventional enterprise landing page and reconstructed it into a high-performance, immersive 3D spatial landscape that operates at a flawless 60 FPS across both mobile and desktop platforms. Absolute masterclass in technical execution.",
    client: "Alex Mercer",
    role: "Chief Technology Officer",
    company: "Nexus Labs",
    tag: "3D Spatial Architecture",
    icon: <Sparkles className="w-4 h-4 text-slate-400" />
  };

  const sideReviews = [
    {
      quote: "The pixel-perfect layout precision and buttery smooth micro-animations they designed for our conversion site drove user engagement up immediately. They know exactly how to scale premium interfaces.",
      client: "Sarah Jenkins",
      role: "Product Director",
      company: "Arc Industries",
      tag: "Premium Conversion Site",
      icon: <Target className="w-4 h-4 text-slate-400" />
    },
    {
      quote: "Engineered a flawless full-stack architecture for our global platform. The code structure is incredibly clean, highly modular, perfectly secure, and lightning-fast.",
      client: "David Vance",
      role: "VP of Engineering",
      company: "Synapse Global",
      tag: "Full-Stack Deployment",
      icon: <Database className="w-4 h-4 text-slate-400" />
    }
  ];

  return (
    <section className="bg-slate-950 pt-40 pb-24 min-h-screen relative overflow-hidden">
      {/* Premium background gradient spotlight overlay */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-slate-900/10 blur-3xl rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        
        {/* Header Block */}
        <div className="mb-16">
          <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-slate-500 mb-2 block">
            System Validation
          </span>
          <h1 className="text-4xl md:text-5xl font-black text-white tracking-tight leading-none">
            CLIENT ALIGNMENTS<span className="text-slate-600">.</span>
          </h1>
        </div>

        {/* Master Bento Grid Configuration Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* ================= LEFT SIDE: MAJOR HERO SPOTLIGHT CARD (7 Cols) ================= */}
          <div className="lg:col-span-7 bg-[#030712] border border-slate-900 rounded-[2.5rem] p-8 md:p-10 flex flex-col justify-between shadow-2xl relative overflow-hidden group">
            {/* Ambient subtle decorative card highlight */}
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-slate-800/10 blur-2xl rounded-full pointer-events-none"></div>
            
            <div>
              {/* Card Meta Top Row */}
              <div className="flex justify-between items-center mb-8">
                <span className="text-[9px] font-bold uppercase tracking-wider text-slate-400 bg-slate-900 border border-slate-800 px-3 py-1 rounded-md">
                  {heroReview.tag}
                </span>
                <Quote className="w-8 h-8 text-slate-900 group-hover:text-slate-800/80 transition-colors duration-300" />
              </div>

              {/* Main Testimonial Statement Quote */}
              <p className="text-white text-lg md:text-xl font-medium tracking-tight leading-relaxed mb-8">
                "{heroReview.quote}"
              </p>
            </div>

            {/* Author Profile Information Data block */}
            <div className="pt-6 border-t border-slate-900 flex items-center justify-between gap-4">
              <div>
                <h4 className="text-base font-bold text-white tracking-wide">
                  {heroReview.client}
                </h4>
                <p className="text-xs text-slate-500 font-medium mt-0.5">
                  {heroReview.role}, <span className="text-slate-400 font-semibold">{heroReview.company}</span>
                </p>
              </div>
              <div className="p-2.5 bg-slate-900 border border-slate-800 rounded-xl">
                {heroReview.icon}
              </div>
            </div>
          </div>

          {/* ================= RIGHT SIDE: STACKED SECONDARY CARD BLOCKS (5 Cols) ================= */}
          <div className="lg:col-span-5 flex flex-col gap-6 justify-between">
            {sideReviews.map((review, i) => (
              <div 
                key={i} 
                className="bg-slate-900/20 border border-slate-900/80 rounded-[2rem] p-8 flex flex-col justify-between flex-1 backdrop-blur-sm hover:border-slate-800/80 hover:bg-slate-900/40 transition-all duration-300 group"
              >
                <div>
                  {/* Small Mini-Card Meta Tag Top Bar */}
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-[9px] font-bold uppercase tracking-wider text-slate-500">
                      {review.tag}
                    </span>
                    <div className="p-2 bg-slate-950 border border-slate-900 group-hover:border-slate-800 rounded-lg transition-colors">
                      {review.icon}
                    </div>
                  </div>

                  {/* Body Statement Content Info */}
                  <p className="text-slate-300 text-sm md:text-base font-medium leading-relaxed mb-6">
                    "{review.quote}"
                  </p>
                </div>

                {/* Individual Mini-Card Footer Author Block */}
                <div className="pt-4 border-t border-slate-900/60">
                  <h4 className="text-sm font-bold text-white tracking-wide">
                    {review.client}
                  </h4>
                  <p className="text-[11px] text-slate-500 font-medium mt-0.5">
                    {review.role} — <span className="text-slate-400 font-semibold">{review.company}</span>
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}

export default Testimonials;