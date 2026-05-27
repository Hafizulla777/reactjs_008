// src/pages/Home.jsx
import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import Hero3D from '../components/Hero3D';
import { ArrowRight, Box, Cpu, Layers } from 'lucide-react';

const Home = () => {
  const containerRef = useRef();

  useEffect(() => {
    // Standard target sanity checking
    if (!containerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.gsap-hero-fade', {
        opacity: 0,
        y: 30,
        duration: 1.0,
        stagger: 0.15,
        ease: 'power3.out',
      });
    }, containerRef);
    
    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative min-h-screen bg-slate-950 flex flex-col justify-center overflow-hidden">
      <Hero3D />

      {/* Added responsive adjustments to safety margins to prevent navigation clipping */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-36 pb-20 relative z-10 w-full">
        <div className="max-w-3xl">
          <span className="gsap-hero-fade inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest text-slate-300 bg-slate-900 border border-slate-800 mb-6">
            <Cpu className="w-3 h-3 text-slate-500" /> Digital Architecture Core
          </span>
          <h1 className="gsap-hero-fade text-4xl sm:text-6xl md:text-7xl font-black text-white tracking-tight leading-none mb-6">
            PREMIUM INDUSTRIAL <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-slate-200 via-slate-400 to-slate-600">
              WEB SOLUTIONS.
            </span>
          </h1>
          <p className="gsap-hero-fade text-base md:text-lg text-slate-400 mb-10 max-w-xl font-normal leading-relaxed">
            Architecting ultra-performance interfaces utilizing spatial rendering engines and structurally sound modern frontends.
          </p>
          <div className="gsap-hero-fade flex flex-wrap gap-4">
            <Link to="/projects" className="bg-white hover:bg-slate-200 text-slate-950 font-bold text-xs uppercase tracking-wider py-4 px-8 rounded-xl transition flex items-center gap-2 group">
              Explore Portfolio
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition" />
            </Link>
            <Link to="/contact" className="bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 font-bold text-xs uppercase tracking-wider py-4 px-8 rounded-xl transition">
              Initialize Project
            </Link>
          </div>
        </div>

        {/* Feature Blocks Container */}
        <div className="gsap-hero-fade grid grid-cols-1 sm:grid-cols-3 gap-8 mt-28 max-w-4xl border-t border-slate-900 pt-10">
          <div className="flex gap-4 items-start">
            <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl text-slate-400"><Box className="w-4 h-4" /></div>
            <div>
              <h3 className="font-bold text-white text-sm uppercase tracking-wide">WebGL Compute</h3>
              <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">3D rendering pipelines optimized directly for web client hardware.</p>
            </div>
          </div>
          <div className="flex gap-4 items-start">
            <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl text-slate-400"><Layers className="w-4 h-4" /></div>
            <div>
              <h3 className="font-bold text-white text-sm uppercase tracking-wide">Clean Utility</h3>
              <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">Uniform code layout paradigms generating predictable scaling limits.</p>
            </div>
          </div>
          <div className="flex gap-4 items-start">
            <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl text-slate-400"><Cpu className="w-4 h-4" /></div>
            <div>
              <h3 className="font-bold text-white text-sm uppercase tracking-wide">GSAP Core Sync</h3>
              <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">Flawless, interrupt-safe animation lifecycles on all screen refreshes.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;