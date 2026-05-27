// src/components/Navbar.jsx
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'Projects', path: '/projects' },
    { name: 'Why Choose Us', path: '/why-choose-us' },
    { name: 'About', path: '/about' },
    { name: 'Testimonials', path: '/testimonials' },
    { name: 'Contact', path: '/contact' },
  ];

  const isActive = (path) => location.pathname === path;

  // Clean explicit handler to eliminate useEffect execution loops entirely
  const handleMobileLinkClick = () => {
    setIsOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-slate-950/70 backdrop-blur-md border-b border-slate-900 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="shrink-0"> {/* Warning Cleared: flex-shrink-0 -> shrink-0 */}
            <Link to="/" className="text-xl font-black tracking-widest text-white">
              PROMAXE<span className="text-slate-600">.IN</span>
            </Link>
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-2">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`px-4 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all duration-200 ${
                  isActive(link.path)
                    ? 'bg-slate-900 text-white border border-slate-700/60'
                    : 'text-slate-400 hover:text-white hover:bg-slate-900/40'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Mobile Button Toggle Container */}
          <div className="flex items-center md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle Navigation Menu"
              className="text-slate-400 hover:text-white p-2.5 bg-slate-900/60 border border-slate-800 rounded-xl transition-all"
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="md:hidden absolute top-20 left-0 w-full bg-slate-950/95 backdrop-blur-xl border-b border-slate-900 px-6 py-8 space-y-2 transition-all duration-300">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={handleMobileLinkClick}
              className={`block px-4 py-3.5 rounded-xl text-sm font-bold uppercase tracking-widest transition-all ${
                isActive(link.path)
                  ? 'bg-slate-900 text-white border-l-2 border-slate-600'
                  : 'text-slate-400 hover:bg-slate-900/60 hover:text-white'
                }`}
            >
              {link.name}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;