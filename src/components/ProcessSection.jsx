import React, { useState } from 'react';
import { FileText, MessageSquare, Code, CheckCircle, Send, ArrowRight, Sparkles } from 'lucide-react';

export default function ProcessSection({ onOpenQuote }) {
  const [selectedStep, setSelectedStep] = useState(0);

  const steps = [
    {
      number: '01',
      title: 'Client Requirement',
      icon: FileText,
      tagline: 'Requirement Intake & Specification',
      description: 'The client shares their project idea, business requirement, or technical problem with us. We collect all relevant assets, goals, target audiences, and data sources.',
      deliverable: 'Initial Requirement Document & Needs Mapping',
      color: 'from-cyan-500 to-blue-500',
    },
    {
      number: '02',
      title: 'Project Discussion',
      icon: MessageSquare,
      tagline: 'Scope, Architecture & Timeline',
      description: 'Our team understands the requirements, scope, timeline, and expected outcome. We map out the technical stack, milestone dates, and clear project cost estimation.',
      deliverable: 'Approved Scope Statement & Architecture Proposal',
      color: 'from-indigo-500 to-purple-500',
    },
    {
      number: '03',
      title: 'Development & Analysis',
      icon: Code,
      tagline: 'Agile Building & Data Engineering',
      description: 'Our developers and data professionals work on the project using modern technologies and industry-standard practices, maintaining transparent progress updates.',
      deliverable: 'Functional Application / BI Dashboard Work-in-Progress',
      color: 'from-purple-500 to-pink-500',
    },
    {
      number: '04',
      title: 'Testing & Review',
      icon: CheckCircle,
      tagline: 'Quality Assurance & Feedback',
      description: 'We test the solution, review the requirements, and make necessary improvements. Includes cross-browser compatibility, security audits, and data validation.',
      deliverable: 'QA Test Report & Client Demo Review',
      color: 'from-amber-500 to-orange-500',
    },
    {
      number: '05',
      title: 'Final Delivery',
      icon: Send,
      tagline: 'Deployment & Support Onboarding',
      description: 'After successful completion and client approval, we deliver the final project with full source code, deployment setup, documentation, and ongoing support.',
      deliverable: 'Live Production Launch + Documentation & Training',
      color: 'from-emerald-500 to-teal-500',
    },
  ];

  return (
    <section id="process" className="section-padding relative bg-[#090d16]/80 border-t border-b border-white/5">
      <div className="container mx-auto px-4 md:px-8">
        
        {/* Section Header */}
        <div className="section-header">
          <div className="badge-tag mb-3">
            <Sparkles className="w-4 h-4 text-cyan-400" />
            <span>Proven Workflow</span>
          </div>
          <h2 className="section-title text-white">How We Work</h2>
          <p className="section-description">
            Our structured 5-step methodology ensures seamless project execution, transparent communication, and predictable high-quality results for every client.
          </p>
        </div>

        {/* Desktop Steps Grid Timeline */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-12">
          {steps.map((step, index) => {
            const Icon = step.icon;
            const isSelected = selectedStep === index;

            return (
              <div
                key={step.number}
                onClick={() => setSelectedStep(index)}
                className={`glass-card p-6 cursor-pointer transition-all duration-300 flex flex-col justify-between ${
                  isSelected ? 'border-cyan-500 shadow-xl bg-[#141c2e] scale-105 z-10' : 'opacity-80 hover:opacity-100'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className={`text-3xl font-extrabold font-mono ${
                      isSelected ? 'text-cyan-400' : 'text-gray-500'
                    }`}>
                      {step.number}
                    </span>
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center bg-gradient-to-br ${step.color} text-white shadow-lg`}>
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  <h3 className="text-lg font-bold text-white mb-2">
                    {step.title}
                  </h3>

                  <p className="text-xs text-gray-400 line-clamp-3">
                    {step.tagline}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs text-cyan-400 font-semibold">
                  <span>Step Details</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            );
          })}
        </div>

        {/* Active Step Details Spotlight */}
        <div className="glass-panel p-6 md:p-8 border-cyan-500/30 relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-8 space-y-4">
              <div className="flex items-center gap-3">
                <span className="px-3 py-1 bg-cyan-500/20 text-cyan-400 rounded-full font-mono text-xs font-bold">
                  STEP {steps[selectedStep].number} OF 05
                </span>
                <span className="text-xs text-gray-400 font-medium uppercase tracking-wider">
                  {steps[selectedStep].tagline}
                </span>
              </div>

              <h3 className="text-2xl md:text-3xl font-bold text-white">
                {steps[selectedStep].title}
              </h3>

              <p className="text-base text-gray-300 leading-relaxed">
                {steps[selectedStep].description}
              </p>

              <div className="bg-[#090d16] p-4 rounded-xl border border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div>
                  <span className="text-xs text-gray-400 uppercase tracking-wider block">Key Deliverable</span>
                  <span className="text-sm font-semibold text-cyan-300">{steps[selectedStep].deliverable}</span>
                </div>
                <button
                  onClick={onOpenQuote}
                  className="px-4 py-2 bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-400 text-xs font-bold rounded-lg transition-all flex items-center gap-2 border border-cyan-500/40"
                >
                  <span>Start This Step</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Visual Indicator Graphic */}
            <div className="lg:col-span-4 flex items-center justify-center">
              <div className="relative w-44 h-44 rounded-full bg-gradient-to-tr from-cyan-500/10 to-indigo-500/10 border border-cyan-500/30 flex items-center justify-center p-6 text-center">
                <div className="absolute inset-0 rounded-full border border-dashed border-cyan-500/40 animate-spin" style={{ animationDuration: '20s' }} />
                <div>
                  <span className="text-4xl font-extrabold font-mono text-cyan-400 block">
                    {steps[selectedStep].number}
                  </span>
                  <span className="text-xs text-gray-300 font-semibold mt-1 block">
                    Secret Tech Milestone
                  </span>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
