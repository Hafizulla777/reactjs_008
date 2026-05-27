// src/pages/Projects.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowUpRight, Box, Sparkles, Cpu } from 'lucide-react';

function Projects() {
  const navigate = useNavigate();

  const projectShowcase = [
    {
      name: "Crystalline Spatial Engine",
      cat: "3D Immersive Landing Page",
      year: "2026",
      icon: <Box className="w-4 h-4 text-slate-300" />,
      // High-fidelity image representation of a 3D glass abstract interface shape
      imgUrl: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80",
      desc: "Hardware-accelerated web engine deploying real-time ray-traced geometric meshes operating at a smooth 60 FPS."
    },
    {
      name: "Apex Vanguard Platform",
      cat: "Premium Conversion Landing Page",
      year: "2026",
      icon: <Sparkles className="w-4 h-4 text-slate-300" />,
      // High-fidelity image representation of clean dark minimalist luxury interface design
      imgUrl: "https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=800&q=80",
      desc: "Ultra-premium conversion layout engineered with refined typography hierarchies and frictionless customer retention logic."
    },
    {
      name: "Vortex Control Dashboard",
      cat: "Full-Stack Web Architecture",
      year: "2025",
      icon: <Cpu className="w-4 h-4 text-slate-300" />,
      // High-fidelity image representation of clean futuristic developer network code metrics
      imgUrl: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80",
      desc: "Highly robust node infrastructure combined with dynamic frontend dashboard monitoring systems optimized globally."
    }
  ];

  // Instantly funnels the client to take action when they show interest in your work
  const handleProjectEngagement = () => {
    navigate('/contact');
  };

  return (
    <section className="bg-slate-950 pt-40 pb-24 min-h-screen relative overflow-hidden">
      {/* Structural technical glowing background mesh */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:5rem_5rem] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_40%,#000_60%,transparent_100%)] opacity-25 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        
        {/* Header Block */}
        <div className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-slate-500 mb-2 block">
              Production Registry
            </span>
            <h1 className="text-4xl md:text-5xl font-black text-white tracking-tight leading-none">
              SELECTED ARTIFACTS<span className="text-slate-600">.</span>
            </h1>
          </div>
          <p className="text-slate-400 text-sm max-w-xs font-medium leading-relaxed">
            Click any deployment card below to initialize connection parameters and apply these system layouts to your brand profile.
          </p>
        </div>

        {/* ================= VISUAL BENTO GALLERY GRID ================= */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {projectShowcase.map((project, index) => (
            <div 
              key={index}
              onClick={handleProjectEngagement}
              className="bg-[#030712] border border-slate-900/80 rounded-[2.5rem] p-6 flex flex-col justify-between group cursor-pointer hover:border-slate-800 hover:bg-slate-900/20 transition-all duration-300 shadow-2xl relative overflow-hidden"
            >
              <div>
                {/* 1. Visual Showcase Frame */}
                <div className="w-full h-52 rounded-[1.75rem] overflow-hidden border border-slate-900 mb-6 relative">
                  {/* Subtle color overlay balancing grid items */}
                  <div className="absolute inset-0 bg-slate-950/20 mix-blend-multiply z-10"></div>
                  <img 
                    src={project.imgUrl} 
                    alt={project.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                {/* 2. Metadata Label Row */}
                <div className="flex justify-between items-center mb-3">
                  <div className="flex items-center gap-2">
                    <div className="p-1.5 bg-slate-900 border border-slate-800 rounded-md text-slate-400">
                      {project.icon}
                    </div>
                    <span className="text-[9px] font-bold uppercase tracking-wider text-slate-500">
                      {project.cat}
                    </span>
                  </div>
                  <span className="text-xs font-mono font-bold text-slate-600 bg-slate-900/60 px-2 py-0.5 rounded border border-slate-800/40">
                    {project.year}
                  </span>
                </div>

                {/* 3. Title and Core Copy Matter */}
                <h3 className="text-xl font-bold text-white tracking-tight group-hover:text-slate-300 transition mb-2">
                  {project.name}
                </h3>
                <p className="text-slate-400 text-xs leading-relaxed font-medium mb-6">
                  {project.desc}
                </p>
              </div>

              {/* 4. Action Button Bar (Links directly to Intake) */}
              <div className="pt-4 border-t border-slate-950 flex items-center justify-between text-[11px] font-bold uppercase tracking-widest text-slate-400 group-hover:text-white transition-colors">
                <span>View Live Artifact</span>
                <div className="p-2 bg-slate-900 border border-slate-800 rounded-xl group-hover:bg-white group-hover:text-slate-950 transition-all duration-300">
                  <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Projects;