// src/pages/Contact.jsx
import React, { useState } from 'react';
import { Mail, Clock, Globe, ArrowUpRight, CheckCircle2 } from 'lucide-react';

function Contact() {
  const [formState, setFormState] = useState({ name: '', email: '', scope: '3d-landing', message: '' });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Native local execution mockup for form handling
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  return (
    <section className="bg-slate-950 pt-40 pb-24 min-h-screen relative overflow-hidden">
      {/* Background radial accent glow */}
      <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] bg-slate-900/20 blur-3xl rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        
        {/* Header Block */}
        <div className="mb-16">
          <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-slate-500 mb-2 block">
            Project Intake
          </span>
          <h1 className="text-4xl md:text-5xl font-black text-white tracking-tight leading-none">
            START A PROJECT<span className="text-slate-600">.</span>
          </h1>
        </div>

        {/* Master Bento Layout Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* ================= LEFT SIDE: STUDIO CHANNELS CARD (5 Cols) ================= */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#030712] border border-slate-900 rounded-[2.5rem] p-8 md:p-10 relative overflow-hidden shadow-2xl">
              <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-slate-800/5 to-transparent blur-2xl rounded-full pointer-events-none"></div>

              <div className="mb-8">
                <h2 className="text-2xl font-bold tracking-tight text-white mb-3">
                  Let's scale your vision.
                </h2>
                <p className="text-sm text-slate-400 font-medium leading-relaxed">
                  Have an enterprise system, custom 3D landing page, or premium web concept to deploy? Drop your metrics and secure a production slot.
                </p>
              </div>

              {/* Information Channels Stack */}
              <div className="space-y-6 pt-4">
                <div className="flex gap-4 items-center">
                  <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl text-slate-400">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[9px] font-bold uppercase tracking-widest text-slate-500 block">Direct Line</span>
                    <a href="mailto:contact@promaxe.in" className="text-sm font-semibold text-white hover:text-slate-400 transition font-mono">
                      contact@promaxe.in
                    </a>
                  </div>
                </div>

                <div className="flex gap-4 items-center">
                  <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl text-slate-400">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[9px] font-bold uppercase tracking-widest text-slate-500 block">Availability</span>
                    <span className="text-sm font-semibold text-white">Mon — Fri / 09:00 — 18:00 IST</span>
                  </div>
                </div>

                <div className="flex gap-4 items-center">
                  <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl text-slate-400">
                    <Globe className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[9px] font-bold uppercase tracking-widest text-slate-500 block">Coordinates</span>
                    <span className="text-sm font-semibold text-white tracking-wide">Hyderabad, IN <span className="text-[10px] font-mono text-slate-600 ml-1">17.4N, 78.4E</span></span>
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* ================= RIGHT SIDE: HIGH-END INTAKE FORM (7 Cols) ================= */}
          <div className="lg:col-span-7">
            <form 
              onSubmit={handleSubmit} 
              className="bg-slate-900/20 border border-slate-900/80 rounded-[2.5rem] p-8 md:p-10 backdrop-blur-sm space-y-6"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Name Input */}
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 block pl-1">Your Name</label>
                  <input 
                    type="text" 
                    required
                    placeholder="John Doe"
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-900 focus:border-slate-700 text-sm font-medium text-white px-4 py-3.5 rounded-xl outline-none transition"
                  />
                </div>

                {/* Email Input */}
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 block pl-1">Email Endpoint</label>
                  <input 
                    type="email" 
                    required
                    placeholder="john@company.com"
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-900 focus:border-slate-700 text-sm font-medium text-white px-4 py-3.5 rounded-xl outline-none transition font-mono"
                  />
                </div>
              </div>

              {/* Custom Selector Dropdown */}
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 block pl-1">Project Classification</label>
                <select 
                  value={formState.scope}
                  onChange={(e) => setFormState({ ...formState, scope: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-900 focus:border-slate-700 text-sm font-semibold text-white px-4 py-3.5 rounded-xl outline-none transition appearance-none cursor-pointer"
                >
                  <option value="3d-landing">3D Immersive Landing Page</option>
                  <option value="premium-landing">Premium Conversion Site</option>
                  <option value="full-stack">Full-Stack Web Architecture</option>
                  <option value="other">Other High-End Request</option>
                </select>
              </div>

              {/* Message Input */}
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400 block pl-1">Brief Blueprint</label>
                <textarea 
                  rows="4"
                  required
                  placeholder="Describe your architectural scope, system design requirements, or timeline expectations..."
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-900 focus:border-slate-700 text-sm font-medium text-white px-4 py-3.5 rounded-xl outline-none transition resize-none leading-relaxed"
                ></textarea>
              </div>

              {/* Submit Trigger Actions */}
              <div className="pt-2">
                <button 
                  type="submit"
                  className="w-full inline-flex items-center justify-between px-6 py-4 bg-white hover:bg-slate-200 text-slate-950 font-bold text-xs uppercase tracking-widest rounded-xl transition-all duration-300 group"
                >
                  <span>Transmit Parameters</span>
                  <div className="p-1 bg-slate-100 rounded-lg text-slate-950 group-hover:bg-white transition">
                    <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </div>
                </button>
              </div>

              {/* Clean Success Handling Toast */}
              {isSubmitted && (
                <div className="flex items-center gap-3 bg-slate-900/90 border border-slate-800 text-slate-200 px-4 py-3 rounded-xl animate-fade-in-up mt-4">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span className="text-xs font-semibold">Data parameters locked! Our core engineers will reach out shortly.</span>
                </div>
              )}
            </form>
          </div>

        </div>

      </div>
    </section>
  );
}

export default Contact;