import React from 'react';
import { ArrowRight, CheckCircle2, MessageSquare, Sparkles } from 'lucide-react';

export default function ClientCTA({ onOpenContact }) {
  const projectTypes = [
    'Website projects',
    'Web applications',
    'Software development',
    'Power BI dashboards',
    'Data analytics',
    'Business dashboards',
    'UI/UX design',
    'Custom technology solutions',
  ];

  return (
    <section className="section-padding relative overflow-hidden">
      {/* Glow Background */}
      <div className="absolute inset-0 bg-gradient-to-r from-cyan-900/30 via-indigo-900/30 to-purple-900/30 blur-2xl pointer-events-none" />

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="glass-panel p-8 md:p-12 border-cyan-500/40 relative overflow-hidden bg-gradient-to-br from-[#0e131f] to-[#141c2e]">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Info */}
            <div className="lg:col-span-7 space-y-4">
              <div className="badge-tag">
                <Sparkles className="w-4 h-4 text-cyan-400" />
                <span>Ready to Start?</span>
              </div>

              <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
                Have a Project in Mind?
              </h2>

              <p className="text-lg md:text-xl text-cyan-300 font-medium">
                Tell us what you want to build. We'll help you turn your idea into a working digital solution.
              </p>

              <p className="text-sm text-gray-300">
                Clients can reach out to Secret Technology for any of the following tailored services:
              </p>

              {/* Tag Pills */}
              <div className="flex flex-wrap gap-2 pt-2">
                {projectTypes.map((type) => (
                  <span
                    key={type}
                    className="px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-semibold text-gray-200 flex items-center gap-1.5"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
                    <span>{type}</span>
                  </span>
                ))}
              </div>
            </div>

            {/* Right Action */}
            <div className="lg:col-span-5 flex flex-col items-center lg:items-end justify-center">
              <div className="p-6 bg-[#090d16] rounded-2xl border border-white/10 w-full max-w-md text-center space-y-4 shadow-xl">
                <MessageSquare className="w-10 h-10 text-cyan-400 mx-auto" />
                <h3 className="text-xl font-bold text-white">Get Custom Project Advice</h3>
                <p className="text-xs text-gray-400">
                  Share your technical problem or business idea with our engineering team for a free consultation.
                </p>
                <button
                  onClick={onOpenContact}
                  className="btn-primary w-full py-3.5 text-sm font-bold flex items-center justify-center gap-2"
                >
                  <span>Submit Your Requirements</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
