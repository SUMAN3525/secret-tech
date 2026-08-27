import React, { useState, useEffect } from 'react';
import { Phone, Mail, Menu, X, ArrowRight, Shield, Code, ChevronRight } from 'lucide-react';

export default function Navbar({ onOpenQuote }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Services', href: '#services' },
    { name: 'How We Work', href: '#process' },
    { name: 'Technologies', href: '#technologies' },
    { name: 'Why Us', href: '#why-us' },
    { name: 'Our Work', href: '#portfolio' },
    { name: 'Quote Calculator', href: '#quote-estimator' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? 'bg-[#07090e]/90 backdrop-blur-md border-b border-white/10 py-3 shadow-2xl' : 'bg-transparent py-5'
    }`}>
      <div className="container mx-auto px-4 md:px-8 flex items-center justify-between">
        
        {/* Brand Logo */}
        <a href="#" className="flex items-center gap-3 group text-decoration-none">
          <div className="relative flex items-center justify-center w-11 h-11 rounded-xl bg-gradient-to-br from-cyan-500/20 to-indigo-500/20 border border-cyan-500/40 group-hover:border-cyan-400 transition-all duration-300">
            <img src="/logo.png" alt="Secret Technology" className="w-8 h-8 object-contain group-hover:scale-105 transition-transform" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-heading font-extrabold text-xl tracking-tight text-white group-hover:text-cyan-400 transition-colors">
                SECRET
              </span>
              <span className="font-heading font-extrabold text-xl tracking-tight text-cyan-400">
                TECH
              </span>
            </div>
            <span className="text-[10px] text-gray-400 uppercase tracking-widest block -mt-1 font-mono">
              Digital & Data Agency
            </span>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center gap-1 bg-[#0e131f]/80 p-1.5 rounded-full border border-white/10 backdrop-blur-md">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="px-4 py-2 text-sm font-medium text-gray-300 hover:text-cyan-400 rounded-full hover:bg-white/5 transition-all"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Right CTA Actions */}
        <div className="hidden sm:flex items-center gap-4">
          <a
            href="tel:8864031980"
            className="flex items-center gap-2 text-xs font-semibold text-gray-300 hover:text-cyan-400 px-3 py-2 rounded-lg bg-white/5 border border-white/10 hover:border-cyan-500/30 transition-all"
          >
            <Phone className="w-3.5 h-3.5 text-cyan-400" />
            <span>8864031980</span>
          </a>

          <button
            onClick={onOpenQuote}
            className="btn-primary py-2.5 px-5 text-sm font-semibold flex items-center gap-2"
          >
            <span>Get a Project Quote</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 rounded-lg bg-white/5 border border-white/10 text-gray-300 hover:text-white"
          aria-label="Toggle Menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0a0e17] border-b border-white/10 px-6 py-6 space-y-4 shadow-2xl animate-fadeIn">
          <div className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between text-base font-medium text-gray-200 hover:text-cyan-400 py-2 border-b border-white/5"
              >
                <span>{link.name}</span>
                <ChevronRight className="w-4 h-4 text-gray-500" />
              </a>
            ))}
          </div>
          
          <div className="pt-4 space-y-3">
            <a
              href="https://wa.me/918864031980"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full py-3 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded-xl font-semibold text-sm"
            >
              <Phone className="w-4 h-4" />
              <span>WhatsApp / Call: 8864031980</span>
            </a>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenQuote();
              }}
              className="btn-primary w-full py-3 text-center text-sm font-semibold flex items-center justify-center gap-2"
            >
              <span>Get a Project Quote</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
