// src/components/Footer.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="w-full bg-slate-950 text-slate-100 pt-16 pb-8 border-t border-slate-900/60">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* ================= BENTO GRID LAYER ================= */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mb-12">
          
          {/* CARD 1: HERO STATEMENT BOX (Black Accent Card) */}
          <div className="md:col-span-7 bg-[#030712] border border-slate-900 rounded-[2.5rem] p-8 md:p-10 flex flex-col justify-between items-start min-h-[260px] relative overflow-hidden group">
            {/* Ambient slate glow backdrop behind text */}
            <div className="absolute top-0 right-0 w-48 h-48 bg-slate-700/5 blur-3xl pointer-events-none rounded-full"></div>
            
            <div className="max-w-md relative z-10">
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-white mb-4 leading-none">
                Build the <span className="text-transparent bg-clip-text bg-gradient-to-r from-slate-400 to-slate-600">Future.</span>
              </h2>
              <p className="text-sm text-slate-400 font-medium leading-relaxed">
                We design and engineer high-performance spatial interfaces at a monumental digital scale. Let's maximize your company's core web horizons.
              </p>
            </div>
            
            <Link 
              to="/contact" 
              className="mt-6 inline-flex items-center justify-center px-8 py-3.5 bg-white text-slate-950 font-bold text-xs uppercase tracking-widest rounded-full hover:bg-slate-200 transition-all duration-300 shadow-md relative z-10"
            >
              Initiate Project
            </Link>
          </div>

          {/* CARD 2: CAPABILITIES / SECTORS BOX */}
          <div className="md:col-span-5 bg-slate-900/40 border border-slate-900/60 rounded-[2.5rem] p-8 flex flex-col justify-center backdrop-blur-sm">
            <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-slate-500 mb-5 block">
              Core Capabilities
            </span>
            <div className="space-y-4 font-bold text-xl sm:text-2xl text-white tracking-tight">
              <Link to="/services" className="flex items-center justify-between group hover:text-slate-400 transition-colors">
                <span>Frontend Architecture</span>
                <ArrowUpRight className="w-4 h-4 text-slate-600 opacity-40 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </Link>
              <Link to="/services" className="flex items-center justify-between group hover:text-slate-400 transition-colors">
                <span>Spatial 3D Experiences</span>
                <ArrowUpRight className="w-4 h-4 text-slate-600 opacity-40 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </Link>
              <Link to="/services" className="flex items-center justify-between group hover:text-slate-400 transition-colors">
                <span>Creative Engineering</span>
                <ArrowUpRight className="w-4 h-4 text-slate-600 opacity-40 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </Link>
            </div>
          </div>

          {/* CARD 3: SITEMAP & HEADQUARTERS MAP BOX */}
          <div className="md:col-span-8 bg-slate-900/40 border border-slate-900/60 rounded-[2.5rem] p-8 grid grid-cols-1 sm:grid-cols-12 gap-8 items-center backdrop-blur-sm">
            
            {/* Links Columns */}
            <div className="sm:col-span-7 grid grid-cols-2 gap-4 text-sm font-semibold text-slate-400">
              <div className="space-y-3">
                <Link to="/" className="block hover:text-white transition">Home</Link>
                <li><Link to="/services" className="block hover:text-white transition">Services</Link></li>
                <Link to="/projects" className="block hover:text-white transition">Projects</Link>
              </div>
              <div className="space-y-3">
                <Link to="/about" className="block hover:text-white transition">About Us</Link>
                <Link to="/why-choose-us" className="block hover:text-white transition">Why Choose Us</Link>
                <Link to="/contact" className="block hover:text-white transition">Contact</Link>
              </div>
            </div>
            
            {/* HQ Info Panel matching screenshot exactly */}
            <div className="sm:col-span-5 border-l border-slate-800/80 pl-0 sm:pl-8 flex flex-col justify-center">
              <span className="text-[9px] font-bold uppercase tracking-[0.25em] text-slate-500 mb-1.5 block">
                Headquarters
              </span>
              <h3 className="text-lg font-bold text-white tracking-wide">
                Hyderabad, IN
              </h3>
              <span className="text-[10px] font-mono text-slate-600 mt-1">
                17.4N, 78.4E
              </span>
            </div>
          </div>

          {/* CARD 4: COMMUNICATIONS / SOCIAL BOX */}
          <div className="md:col-span-4 bg-slate-900/40 border border-slate-900/60 rounded-[2.5rem] p-8 flex flex-col items-center justify-center text-center backdrop-blur-sm group">
            <div className="p-3 bg-slate-950 border border-slate-800 rounded-2xl text-slate-400 group-hover:text-slate-200 group-hover:border-slate-700 transition-all duration-300 mb-4">
              <Mail className="w-5 h-5" />
            </div>
            <a 
              href="mailto:contact@promaxe.in" 
              className="text-base font-bold tracking-tight text-white hover:text-slate-400 transition"
            >
              contact@promaxe.in
            </a>
            
            {/* Custom minimalist brand handles */}
            <div className="flex space-x-4 mt-4 text-xs font-bold uppercase tracking-widest text-slate-500">
              <a href="#" className="hover:text-slate-300 transition">LN</a>
              <a href="#" className="hover:text-slate-300 transition">X</a>
              <a href="#" className="hover:text-slate-300 transition">GH</a>
            </div>
          </div>

        </div>

        {/* ================= BOTTOM PANEL LAYER ================= */}
        <div className="pt-6 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] font-medium uppercase tracking-[0.2em] text-slate-600">
          <p>© {new Date().getFullYear()} PROMAXE PROJECTS AND INDUSTRIES</p>
          <div className="flex space-x-6">
            <a href="#" className="hover:text-slate-400 transition">Privacy</a>
            <a href="#" className="hover:text-slate-400 transition">Terms</a>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;