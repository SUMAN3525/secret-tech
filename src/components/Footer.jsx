import React from 'react';
import { Phone, Mail, ArrowUp, Code2, Globe } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#05070a] border-t border-white/10 pt-16 pb-12 relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-8">
        
        {/* Top Footer Row */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          
          {/* Brand Col */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <img src="/logo.png" alt="Secret Tech Logo" className="w-10 h-10 object-contain" />
              <div>
                <span className="font-heading font-extrabold text-2xl tracking-tight text-white">
                  SECRET <span className="text-cyan-400">TECH</span>
                </span>
                <span className="text-[10px] text-gray-400 font-mono block">Secret Technology</span>
              </div>
            </div>

            <p className="text-sm text-gray-300 italic">
              "Building Digital Solutions. Turning Data Into Insights."
            </p>

            <p className="text-xs text-gray-400 leading-relaxed max-w-md">
              Secret Technology is a service-based technology company that helps businesses, startups, and individuals turn their ideas into real digital products through custom web development, Power BI dashboards, and data analytics.
            </p>
          </div>

          {/* Core Services Links */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Services Offered</h4>
            <div className="flex flex-col space-y-2 text-xs text-gray-400">
              <a href="#services" className="hover:text-cyan-400 transition-colors">Web Development</a>
              <a href="#services" className="hover:text-cyan-400 transition-colors">Data Analytics</a>
              <a href="#services" className="hover:text-cyan-400 transition-colors">Power BI Dashboard Development</a>
              <a href="#services" className="hover:text-cyan-400 transition-colors">Full-Stack Development</a>
              <a href="#services" className="hover:text-cyan-400 transition-colors">UI/UX Design</a>
              <a href="#services" className="hover:text-cyan-400 transition-colors">Custom Software Development</a>
              <a href="#services" className="hover:text-cyan-400 transition-colors">Website Maintenance & Support</a>
            </div>
          </div>

          {/* Direct Contact Info */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Direct Contact</h4>
            <div className="space-y-3 pt-1">
              
              <a href="tel:8864031980" className="flex items-center gap-3 text-xs text-gray-300 hover:text-cyan-400 transition-colors">
                <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-cyan-400">
                  <Phone className="w-4 h-4" />
                </div>
                <span className="font-semibold">8864031980</span>
              </a>

              <a href="mailto:sumanrowl32@gmail.com" className="flex items-center gap-3 text-xs text-gray-300 hover:text-cyan-400 transition-colors">
                <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-cyan-400">
                  <Mail className="w-4 h-4" />
                </div>
                <span className="font-semibold">sumanrowl32@gmail.com</span>
              </a>

            </div>
          </div>

        </div>

        {/* Bottom Copyright Row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <p>© 2026 Secret Technology. All Rights Reserved.</p>

          <div className="flex items-center gap-4">
            <span className="hover:text-gray-300 cursor-pointer">Privacy Policy</span>
            <span>•</span>
            <span className="hover:text-gray-300 cursor-pointer">Terms of Service</span>
            <span>•</span>
            <button
              onClick={scrollToTop}
              className="p-2 rounded-lg bg-white/5 hover:bg-cyan-500/20 text-gray-400 hover:text-cyan-400 transition-all flex items-center gap-1"
            >
              <span>Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
