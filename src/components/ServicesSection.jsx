import React, { useState } from 'react';
import { 
  Globe, 
  BarChart, 
  LayoutDashboard, 
  Layers, 
  Palette, 
  Cpu, 
  Code2, 
  Server, 
  Wrench,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  X
} from 'lucide-react';

export default function ServicesSection({ onSelectService }) {
  const [activeModalService, setActiveModalService] = useState(null);

  const services = [
    {
      id: 'web-dev',
      title: 'Web Development',
      icon: Globe,
      color: 'from-cyan-500 to-blue-600',
      badge: 'Core Service',
      description: 'We create modern, responsive, secure, and scalable websites and web applications for businesses and startups.',
      features: [
        'Custom Business Websites',
        'Responsive Mobile Design',
        'SEO & Speed Optimization',
        'E-Commerce & SaaS Platforms'
      ],
      technologies: ['React.js', 'Next.js', 'Tailwind CSS', 'HTML/CSS'],
    },
    {
      id: 'data-analytics',
      title: 'Data Analytics',
      icon: BarChart,
      color: 'from-indigo-500 to-purple-600',
      badge: 'High Impact',
      description: 'We convert raw business data into meaningful insights that help clients understand performance and make better decisions.',
      features: [
        'Data Cleansing & Transformation',
        'Predictive & Trend Analysis',
        'Automated ETL Data Pipelines',
        'Key Performance Indicator (KPI) Tracking'
      ],
      technologies: ['Excel', 'SQL', 'Python', 'Power BI'],
    },
    {
      id: 'power-bi',
      title: 'Power BI Dashboards',
      icon: LayoutDashboard,
      color: 'from-amber-500 to-yellow-600',
      badge: 'Specialized',
      description: 'We build interactive dashboards and reports for sales, finance, operations, inventory, customers, and business performance.',
      features: [
        'Interactive Visual Reports',
        'Sales, Revenue & Inventory Dashboards',
        'Scheduled Automated Data Refresh',
        'DAX Measures & Custom Metrics'
      ],
      technologies: ['Power BI Desktop', 'DAX', 'Power Query', 'SQL'],
    },
    {
      id: 'full-stack',
      title: 'Full-Stack Development',
      icon: Layers,
      color: 'from-purple-500 to-pink-600',
      badge: 'Popular',
      description: 'We develop complete web applications including frontend, backend, APIs, databases, authentication, and deployment.',
      features: [
        'End-to-End System Architecture',
        'User Authentication & RBAC',
        'REST APIs & Microservices',
        'Database Schema & Hosting Setup'
      ],
      technologies: ['React.js', 'Node.js', 'MongoDB', 'MySQL'],
    },
    {
      id: 'ui-ux',
      title: 'UI/UX Design',
      icon: Palette,
      color: 'from-pink-500 to-rose-600',
      badge: 'Design Excellence',
      description: 'We design clean, user-friendly, responsive interfaces focused on usability and modern user experience.',
      features: [
        'Wireframing & Visual Prototypes',
        'User Journey Mapping',
        'Responsive Mobile-First Layouts',
        'Design Systems & UI Kits'
      ],
      technologies: ['Figma', 'CSS3', 'Modern Typography', 'Interactions'],
    },
    {
      id: 'custom-software',
      title: 'Custom Software Solutions',
      icon: Cpu,
      color: 'from-emerald-500 to-teal-600',
      badge: 'Tailored',
      description: 'We develop customized software solutions according to the specific requirements of each client.',
      features: [
        'Tailored Business Automation Tools',
        'Internal CRM & Admin Dashboards',
        'Third-Party API Integration',
        'Legacy Software Modernization'
      ],
      technologies: ['Node.js', 'Express.js', 'REST APIs', 'MySQL'],
    },
    {
      id: 'frontend-dev',
      title: 'Frontend Development',
      icon: Code2,
      color: 'from-blue-500 to-cyan-500',
      badge: 'Interactive UI',
      description: 'Custom React & Next.js user interfaces built for maximum speed, interactivity, and pixel-perfect aesthetics.',
      features: [
        'Single Page Applications (SPAs)',
        'Component Library Architecture',
        'Interactive Animations & Effects',
        'Cross-Browser Consistency'
      ],
      technologies: ['React.js', 'JavaScript', 'HTML5', 'CSS3'],
    },
    {
      id: 'backend-dev',
      title: 'Backend Development',
      icon: Server,
      color: 'from-slate-600 to-slate-800',
      badge: 'Scalable Systems',
      description: 'Robust server-side logic, secure REST APIs, database queries, and cloud integrations for heavy traffic.',
      features: [
        'Secure RESTful API Development',
        'Database Modeling & Indexing',
        'JWT Auth & Data Encryption',
        'Server Performance Optimization'
      ],
      technologies: ['Node.js', 'Express.js', 'MongoDB', 'MySQL'],
    },
    {
      id: 'maintenance',
      title: 'Website Maintenance & Support',
      icon: Wrench,
      color: 'from-teal-500 to-cyan-600',
      badge: '24/7 SLA',
      description: 'Continuous security updates, bug fixes, speed enhancements, and server monitoring for active projects.',
      features: [
        'Security Patches & Malware Scans',
        'Speed & Performance Audits',
        'Content Updates & Upgrades',
        'Dedicated Technical Support'
      ],
      technologies: ['Git', 'GitHub', 'CI/CD', 'Cloud Monitoring'],
    },
  ];

  return (
    <section id="services" className="section-padding relative">
      <div className="container mx-auto px-4 md:px-8">
        
        {/* Section Header */}
        <div className="section-header">
          <div className="badge-tag mb-3">
            <Sparkles className="w-4 h-4 text-cyan-400" />
            <span>End-to-End Capabilities</span>
          </div>
          <h2 className="section-title text-white">Our Core Services</h2>
          <p className="section-description">
            From initial business requirement to production deployment and data visual analytics, Secret Technology offers complete digital engineering services tailored to your goals.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <div
                key={service.id}
                className="glass-card p-6 md:p-8 flex flex-col justify-between group"
              >
                <div>
                  {/* Top Bar Icon & Badge */}
                  <div className="flex items-center justify-between mb-6">
                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center bg-gradient-to-br ${service.color} text-white shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className="w-7 h-7" />
                    </div>
                    <span className="text-[11px] font-mono font-semibold px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-cyan-400">
                      {service.badge}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-cyan-300 transition-colors">
                    {service.title}
                  </h3>

                  <p className="text-sm text-gray-300 leading-relaxed mb-6">
                    {service.description}
                  </p>

                  {/* Key Feature Bullets */}
                  <ul className="space-y-2 mb-6">
                    {service.features.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-gray-400">
                        <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Pills & Actions */}
                <div className="pt-4 border-t border-white/10">
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {service.technologies.map((tech) => (
                      <span key={tech} className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#090d16] text-gray-300 border border-white/5">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between">
                    <button
                      onClick={() => setActiveModalService(service)}
                      className="text-xs font-semibold text-gray-400 hover:text-white transition-colors"
                    >
                      View Details
                    </button>
                    <button
                      onClick={() => onSelectService(service.title)}
                      className="text-xs font-bold text-cyan-400 hover:text-cyan-300 flex items-center gap-1.5 group/btn"
                    >
                      <span>Request Service</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>

      {/* Service Detail Modal */}
      {activeModalService && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
          <div className="glass-panel w-full max-w-2xl p-6 md:p-8 relative bg-[#0e131f] border-cyan-500/30">
            <button
              onClick={() => setActiveModalService(null)}
              className="absolute top-4 right-4 p-2 rounded-full bg-white/5 text-gray-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-4 mb-4">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-br ${activeModalService.color} text-white`}>
                <activeModalService.icon className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white">{activeModalService.title}</h3>
                <span className="text-xs text-cyan-400 font-mono">{activeModalService.badge}</span>
              </div>
            </div>

            <p className="text-sm text-gray-300 leading-relaxed mb-6">
              {activeModalService.description}
            </p>

            <div className="space-y-4 mb-6">
              <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400">Included Scope & Deliverables</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {activeModalService.features.map((feat, i) => (
                  <div key={i} className="p-3 bg-[#090d16] rounded-lg border border-white/5 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                    <span className="text-xs font-medium text-gray-200">{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-white/10">
              <button
                onClick={() => setActiveModalService(null)}
                className="px-4 py-2 text-xs font-semibold text-gray-400 hover:text-white"
              >
                Close Window
              </button>
              <button
                onClick={() => {
                  const title = activeModalService.title;
                  setActiveModalService(null);
                  onSelectService(title);
                }}
                className="btn-primary py-2.5 px-5 text-xs font-bold"
              >
                <span>Get Quote for {activeModalService.title}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
