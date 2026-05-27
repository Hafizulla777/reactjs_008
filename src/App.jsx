// src/App.jsx
import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Projects from './pages/Projects';
import WhyChooseUs from './pages/WhyChooseUs';
import Testimonials from './pages/Testimonials';
import Contact from './pages/Contact';
import { ArrowUpRight, ShieldCheck, Stars, Zap, Quote, MessageSquare, Plus } from 'lucide-react';

// ================= PREMIUM INTERACTIVE MARQUEE & RETENTION REVIEW SYSTEM =================
function InteractiveMarqueeShowcase() {
  const navigate = useNavigate();
  const [isPaused, setIsPaused] = useState(false);
  const [scrollOffset, setScrollOffset] = useState(0);

  // Dynamic state repository for instant user reviews injection
  const [reviews, setReviews] = useState([
    { quote: "Promaxe reconstructed our conventional layout into a high-performance 3D landscape operating at a flawless 60 FPS.", client: "Alex Mercer", company: "Nexus Labs" },
    { quote: "The clean atomic architecture and pixel-perfect design parameters optimization drove our conversion metrics up immediately.", client: "Sarah Jenkins", company: "Arc Industries" }
  ]);

  // Review Form Capture State
  const [newReview, setNewReview] = useState({ name: '', company: '', message: '' });
  const [formFeedback, setFormFeedback] = useState(false);

  const staticProjects = [
    { title: "Quantum 3D Configurator", stack: "R3F / WebGL", desc: "Real-time vector render space optimized for native frame performance.", img: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=400&q=80" },
    { title: "Aether UI System", stack: "React / Tailwind", desc: "Frictionless micro-interaction frameworks built to handle high user loads.", img: "https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=400&q=80" },
    { title: "Vortex Data Node", stack: "Node / Full-Stack", desc: "High-throughput server telemetry monitoring and database synchronization.", img: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=400&q=80" },
    { title: "Nova Immersive Shell", stack: "Three.js / Shaders", desc: "Hardware-accelerated web landscapes engineered for maximum authority.", img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=400&q=80" }
  ];

  // Quad-set duplicate mapping array engine ensures no visible breaks on screen
  const continuousTracks = [...staticProjects, ...staticProjects, ...staticProjects, ...staticProjects];

  // JavaScript Animation Loop bypassing unstable css ticker engines
  useEffect(() => {
    let frameId;
    const executeScroll = () => {
      if (!isPaused) {
        setScrollOffset((prev) => {
          // Reset positioning carefully before empty screen whitespace renders
          if (prev <= -1200) return 0;
          return prev - 0.75; // Custom glide vector speed parameter
        });
      }
      frameId = requestAnimationFrame(executeScroll);
    };
    frameId = requestAnimationFrame(executeScroll);
    return () => cancelAnimationFrame(frameId);
  }, [isPaused]);

  // Secure Event Isolation Routing Engine
  const handleNavigation = (e, targetPath) => {
    e.preventDefault();
    e.stopPropagation(); // Kills background ticker thread calculations on click
    window.scrollTo(0, 0); // Forces the viewport back to header baseline parameters
    navigate(targetPath);
  };

  // Handle dynamic injection form logic
  const handleReviewSubmission = (e) => {
    e.preventDefault();
    if (!newReview.name || !newReview.message) return;

    setReviews([
      { quote: newReview.message, client: newReview.name, company: newReview.company || "Independent Elite" },
      ...reviews
    ]);

    setNewReview({ name: '', company: '', message: '' });
    setFormFeedback(true);
    setTimeout(() => setFormFeedback(false), 4000);
  };

  return (
    <section className="bg-slate-950 pb-24 border-t border-slate-900/60 pt-16 overflow-hidden relative">
      
      {/* SECTION 1: DELIBERATE LIVE PRODUCTION FEEDS (LEFT-TO-RIGHT TICKER) */}
      <div className="mb-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 mb-8">
          <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-slate-500 block mb-2">Live Production Feed</span>
          <h2 className="text-2xl font-black text-white tracking-tight md:text-3xl">FRONTEND PROJECTS INTERACTIVE TRACK</h2>
        </div>

        {/* Outer Viewport Box */}
        <div className="w-full relative overflow-hidden border-y border-slate-900/80 bg-slate-900/5 py-8 backdrop-blur-sm">
          
          {/* Hardware Accelerated Glide Wrapper Container */}
          <div 
            className="flex gap-6 will-change-transform"
            style={{ transform: `translateX(${scrollOffset}px)` }}
          >
            {continuousTracks.map((card, i) => (
              <div 
                key={i} 
                onMouseEnter={() => setIsPaused(true)}
                onMouseLeave={() => setIsPaused(false)}
                className="w-80 bg-[#030712] border border-slate-900 hover:border-slate-600 p-6 rounded-[2.5rem] shrink-0 transition-all duration-300 ease-out transform hover:-translate-y-4 hover:scale-[1.05] hover:shadow-[0_25px_50px_rgba(0,0,0,0.85)] group/card relative cursor-pointer"
              >
                {/* Visual Cover Screen */}
                <div className="w-full h-44 rounded-2xl overflow-hidden mb-4 border border-slate-900 relative">
                  <div className="absolute inset-0 bg-slate-950/20 group-hover/card:bg-transparent transition-colors z-10" />
                  <img src={card.img} alt={card.title} className="w-full h-full object-cover group-hover/card:scale-105 transition-transform duration-500" />
                </div>

                {/* Micro Meta Rows */}
                <div className="flex justify-between items-center mb-2">
                  <span className="text-[9px] font-mono font-bold text-slate-500 tracking-wider uppercase">{card.stack}</span>
                  <Zap className="w-3 h-3 text-slate-600 group-hover/card:text-emerald-400 transition-colors" />
                </div>

                {/* Project Data Parameters */}
                <h4 className="text-base font-bold text-white tracking-tight">{card.title}</h4>
                <p className="text-xs text-slate-400 font-medium mt-1.5 leading-relaxed mb-6 whitespace-normal">{card.desc}</p>

                {/* TWIN DUAL ACTION DIRECT ROUTING BUTTONS */}
                <div className="grid grid-cols-2 gap-2 pt-4 border-t border-slate-950">
                  <button 
                    onClick={(e) => handleNavigation(e, '/contact')}
                    className="px-3 py-2.5 bg-white hover:bg-slate-200 text-slate-950 rounded-xl font-bold text-[10px] uppercase tracking-wider text-center transition-all cursor-pointer relative z-30"
                  >
                    Contact
                  </button>
                  <button 
                    onClick={(e) => handleNavigation(e, '/projects')}
                    className="px-3 py-2.5 bg-slate-900 hover:bg-slate-800 text-white border border-slate-800 hover:border-slate-700 rounded-xl font-bold text-[10px] uppercase tracking-wider flex items-center justify-center gap-1 transition-all cursor-pointer relative z-30"
                  >
                    <span>Explore</span>
                    <ArrowUpRight className="w-3 h-3 text-slate-400" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* SECTION 2: MASTER REVIEWS GENERATOR INTEGRATION SPLIT GRID */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 mb-20">
        <div className="mb-8">
          <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-slate-500 block mb-2">Validation Matrix</span>
          <h3 className="text-2xl font-black text-white tracking-tight md:text-3xl">CLIENT REGISTRY & LIVE DEPLOYMENTS</h3>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT INTERFACE (7 Cols): Active Live Reviews Display Panel */}
          <div className="lg:col-span-7 space-y-4 max-h-[460px] overflow-y-auto pr-2 custom-scrollbar">
            {reviews.map((rev, index) => (
              <div key={index} className="bg-[#030712] border border-slate-900/80 rounded-3xl p-6 relative overflow-hidden shadow-xl transition-all duration-300 hover:border-slate-800 group">
                <Quote className="absolute right-6 top-6 w-10 h-10 text-slate-900/30 pointer-events-none" />
                <p className="text-slate-300 text-sm font-medium leading-relaxed mb-4 pr-6">
                  "{rev.quote}"
                </p>
                <h5 className="text-[10px] font-bold tracking-widest uppercase text-slate-500 font-mono">
                  // {rev.client} <span className="text-slate-600">—</span> <span className="text-slate-400 font-sans normal-case font-semibold">{rev.company}</span>
                </h5>
              </div>
            ))}
          </div>

          {/* RIGHT INTERFACE (5 Cols): Live Dynamic Review Injection Portal */}
          <div className="lg:col-span-5">
            <form onSubmit={handleReviewSubmission} className="bg-slate-900/20 border border-slate-900 rounded-[2.5rem] p-6 md:p-8 space-y-4 backdrop-blur-sm relative">
              <div className="flex items-center gap-2.5 mb-2">
                <MessageSquare className="w-4 h-4 text-slate-400" />
                <h4 className="text-xs font-bold uppercase tracking-widest text-slate-300">Add Studio Parameter Review</h4>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <input 
                  type="text" 
                  required
                  placeholder="Your Name"
                  value={newReview.name}
                  onChange={(e) => setNewReview({ ...newReview, name: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-900 focus:border-slate-700 text-xs text-white px-4 py-3 rounded-xl outline-none transition"
                />
                <input 
                  type="text"
                  placeholder="Company / Stack"
                  value={newReview.company}
                  onChange={(e) => setNewReview({ ...newReview, company: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-900 focus:border-slate-700 text-xs text-white px-4 py-3 rounded-xl outline-none transition"
                />
              </div>

              <textarea 
                rows="3"
                required
                placeholder="Type your studio user experience feedback or core architecture evaluation parameters here..."
                value={newReview.message}
                onChange={(e) => setNewReview({ ...newReview, message: e.target.value })}
                className="w-full bg-slate-950 border border-slate-900 focus:border-slate-700 text-xs text-white px-4 py-3 rounded-xl outline-none transition resize-none leading-relaxed"
              />

              <button 
                type="submit" 
                className="w-full py-3.5 bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 rounded-xl text-[10px] font-bold uppercase tracking-widest text-white flex items-center justify-center gap-2 transition-all duration-200 shadow-md"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Inject Feedback Node</span>
              </button>

              {formFeedback && (
                <div className="text-[10px] text-emerald-400 font-mono text-center pt-1 animate-pulse">
                  &gt;&gt; REVIEW NODE PARSED AND INJECTED LIVE.
                </div>
              )}
            </form>
          </div>

        </div>
      </div>

      {/* SECTION 3: BENTO SYSTEM VALIDATION RETENTION BAR */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="bg-[#030712] border border-slate-900 rounded-[2.5rem] p-8 grid grid-cols-1 md:grid-cols-3 gap-8 items-center shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-slate-800/5 blur-2xl rounded-full pointer-events-none"></div>
          
          <div className="flex gap-4 items-start">
            <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl text-emerald-500 shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">100% Quality Pass Rate</h4>
              <p className="text-xs text-slate-400 mt-1 font-medium leading-relaxed">System parameters verified across major hardware displays and local GPU layers.</p>
            </div>
          </div>

          <div className="flex gap-4 items-start border-y md:border-y-0 md:border-x border-slate-900 py-6 md:py-0 md:px-8">
            <div className="p-3 bg-slate-900 border border-slate-800 rounded-xl shrink-0">
              <Stars className="w-5 h-5 text-slate-400" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">Elite Brand Retainer</h4>
              <p className="text-xs text-slate-400 mt-1 font-medium leading-relaxed">High-performance custom spatial interactions engineered to retain visitor conversion scales.</p>
            </div>
          </div>

          <div className="pl-0 md:pl-4 flex flex-col justify-center">
            <span className="text-[9px] font-mono font-bold text-slate-500 tracking-widest uppercase">System Execution Summary</span>
            <div className="text-2xl font-black text-white mt-1 tracking-tight">STABLE CONFIGURATION</div>
          </div>
        </div>
      </div>

    </section>
  );
}

// ================= MAIN APP CORE ROUTING WRAPPER =================
function App() {
  return (
    <Router basename={window.location.pathname.startsWith('/reactjs_008') ? '/reactjs_008' : '/'}>
      <div className="bg-slate-950 text-slate-100 min-h-screen font-sans selection:bg-slate-600 selection:text-slate-100 overflow-x-hidden">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/why-choose-us" element={<WhyChooseUs />} />
            <Route path="/testimonials" element={<Testimonials />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        
        {/* Rendered marquee layout sitting right above the global footer */}
        <InteractiveMarqueeShowcase />
        
        <Footer />
      </div>
    </Router>
  );
}

export default App;