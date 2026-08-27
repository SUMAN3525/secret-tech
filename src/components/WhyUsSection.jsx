import React from 'react';
import { 
  Users, 
  Sliders, 
  Cpu, 
  MessageSquare, 
  Briefcase, 
  TrendingUp, 
  BarChart, 
  Headphones,
  Sparkles,
  CheckCircle2
} from 'lucide-react';

export default function WhyUsSection() {
  const reasons = [
    {
      title: 'Client-Focused Development',
      icon: Users,
      description: 'Your goals drive every line of code we write. We listen carefully to user needs and prioritize features that deliver direct business value.',
      color: 'from-cyan-500 to-blue-500',
    },
    {
      title: 'Customized Solutions',
      icon: Sliders,
      description: 'No one-size-fits-all templates. We architect tailored websites, software, and dashboards built strictly to match your unique requirements.',
      color: 'from-indigo-500 to-purple-500',
    },
    {
      title: 'Modern Technologies',
      icon: Cpu,
      description: 'We stay ahead of tech trends utilizing React, Next.js, Node.js, Power BI, and modern databases to keep your business ahead of competitors.',
      color: 'from-purple-500 to-pink-500',
    },
    {
      title: 'Transparent Communication',
      icon: MessageSquare,
      description: 'Clear milestone updates, real-time code visibility, and accessible direct communication throughout the entire development lifecycle.',
      color: 'from-pink-500 to-rose-500',
    },
    {
      title: 'Professional Project Handling',
      icon: Briefcase,
      description: 'Structured sprint milestones, disciplined version control, strict timeline adherence, and rigorous quality assurance reviews.',
      color: 'from-amber-500 to-orange-500',
    },
    {
      title: 'Scalable Solutions',
      icon: TrendingUp,
      description: 'Built for enterprise growth. Modular code architectures and cloud-ready infrastructure that effortlessly scale as your business expands.',
      color: 'from-emerald-500 to-teal-500',
    },
    {
      title: 'Data-Driven Decision Making',
      icon: BarChart,
      description: 'Turn chaotic data into strategic clarity with custom Power BI dashboards, automated analytics, and actionable KPI visualizations.',
      color: 'from-teal-500 to-cyan-500',
    },
    {
      title: 'Post-Project Support',
      icon: Headphones,
      description: 'Our relationship extends beyond delivery. We provide continuous maintenance, security updates, and enhancements for peace of mind.',
      color: 'from-blue-500 to-indigo-500',
    },
  ];

  return (
    <section id="why-us" className="section-padding relative bg-[#090d16]/90 border-t border-b border-white/5">
      <div className="container mx-auto px-4 md:px-8">
        
        {/* Header */}
        <div className="section-header">
          <div className="badge-tag mb-3">
            <Sparkles className="w-4 h-4 text-cyan-400" />
            <span>The Secret Tech Advantage</span>
          </div>
          <h2 className="section-title text-white">Why Choose Secret Technology?</h2>
          <p className="section-description">
            We bridge the gap between technical complexity and business goals. Here is why clients rely on Secret Technology for their critical digital initiatives.
          </p>
        </div>

        {/* 8 Pillar Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reasons.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={index}
                className="glass-card p-6 flex flex-col justify-between group hover:border-cyan-500/40 transition-all duration-300"
              >
                <div>
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-br ${item.color} text-white mb-5 shadow-lg group-hover:scale-110 transition-transform`}>
                    <Icon className="w-6 h-6" />
                  </div>

                  <h3 className="text-lg font-bold text-white mb-2 group-hover:text-cyan-300 transition-colors">
                    {item.title}
                  </h3>

                  <p className="text-xs text-gray-300 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-white/10 flex items-center gap-1.5 text-[11px] text-cyan-400 font-medium">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Guaranteed Quality Standard</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
