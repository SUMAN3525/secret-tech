import React, { useState } from 'react';
import { ExternalLink, Filter, Sparkles, ArrowRight, Eye, CheckCircle2, X, BarChart2 } from 'lucide-react';

export default function PortfolioSection({ onSelectProject }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProjectModal, setSelectedProjectModal] = useState(null);

  const categories = ['All', 'Web Development', 'Data Analytics', 'Power BI', 'UI/UX', 'Custom Software'];

  const projects = [
    {
      id: 1,
      name: 'Apex Global Sales & Revenue Power BI Dashboard',
      category: 'Power BI',
      technologies: ['Power BI', 'DAX', 'SQL Server', 'Excel'],
      shortDescription: 'Interactive executive reporting suite tracking monthly revenue, gross margins, regional sales performance, and sales rep KPIs.',
      fullDetails: 'Designed and engineered an automated enterprise Power BI workspace integrating 5 legacy data sources. Reduced weekly reporting prep time from 14 hours to automated real-time refresh.',
      metrics: ['14h → Instant Automated Refresh', '100% Data Accuracy', '5 Integrated Data Sources'],
      image: '/dashboard_mockup.png',
    },
    {
      id: 2,
      name: 'Nexus Cloud SaaS Web Application',
      category: 'Web Development',
      technologies: ['React.js', 'Next.js', 'Node.js', 'Tailwind CSS'],
      shortDescription: 'High-performance cloud management portal with subscription billing, team RBAC, real-time metrics, and dark/light UI themes.',
      fullDetails: 'Developed a scalable React & Next.js SaaS frontend backed by a Node.js microservice architecture. Achieved 99+ Lighthouse performance score and 0.4s initial load time.',
      metrics: ['99+ Lighthouse Score', '0.4s Page Load', '10,000+ Daily Active Users'],
      image: '/logo.png',
    },
    {
      id: 3,
      name: 'Supply Chain & Inventory Data Analytics Platform',
      category: 'Data Analytics',
      technologies: ['Data Analytics', 'Python', 'Excel', 'REST APIs'],
      shortDescription: 'Advanced predictive analytics model for forecasting inventory demand, supplier delay risks, and stockout bottlenecks.',
      fullDetails: 'Transformed millions of row-level transaction logs into actionable inventory re-order alerts, reducing stockouts by 35% across 12 warehouse hubs.',
      metrics: ['35% Stockout Reduction', 'Predictive Demand Model', '12 Warehouses Synchronized'],
      image: '/dashboard_mockup.png',
    },
    {
      id: 4,
      name: 'OmniHealth Patient Management Custom Software',
      category: 'Custom Software',
      technologies: ['Node.js', 'Express.js', 'MySQL', 'React.js'],
      shortDescription: 'Custom HIPAA-compliant clinical CRM for appointment scheduling, patient records, prescription tracking, and billing.',
      fullDetails: 'Built a customized end-to-end medical practice management software with role-based access control, encrypted database storage, and automated SMS reminders.',
      metrics: ['HIPAA Compliant', '50,000 Patient Records', 'Zero Downtime'],
      image: '/logo.png',
    },
    {
      id: 5,
      name: 'FinTech Investment Mobile & Web UI/UX Design System',
      category: 'UI/UX',
      technologies: ['UI/UX Design', 'CSS', 'HTML', 'Figma'],
      shortDescription: 'Complete design system and user interface redesign focused on portfolio management, transaction history, and instant transfers.',
      fullDetails: 'Crafted a sleek, user-friendly interface with glassmorphism components, vibrant dark mode color hierarchy, and intuitive user journeys.',
      metrics: ['45% Conversion Increase', 'User Satisfaction 4.9/5', '120+ Design Components'],
      image: '/dashboard_mockup.png',
    },
    {
      id: 6,
      name: 'Retail Chain Multi-Store Power BI Suite',
      category: 'Power BI',
      technologies: ['Power BI', 'Excel', 'MySQL', 'REST APIs'],
      shortDescription: 'Multi-location store analytics tracking footfall, average basket size, peak shopping hours, and inventory turnover rate.',
      fullDetails: 'Created consolidated multi-branch Power BI dashboards enabling store managers to optimize staffing schedules and promotion strategies.',
      metrics: ['42 Retail Branches', 'Real-time Footfall Tracking', '22% Sales Lift'],
      image: '/dashboard_mockup.png',
    },
  ];

  const filteredProjects = activeCategory === 'All'
    ? projects
    : projects.filter(p => p.category === activeCategory);

  return (
    <section id="portfolio" className="section-padding relative bg-[#07090e]">
      <div className="container mx-auto px-4 md:px-8">
        
        {/* Header */}
        <div className="section-header">
          <div className="badge-tag mb-3">
            <Sparkles className="w-4 h-4 text-cyan-400" />
            <span>Proven Track Record</span>
          </div>
          <h2 className="section-title text-white">Our Work</h2>
          <p className="section-description">
            Explore recent digital solutions, Power BI dashboards, web applications, and custom software systems delivered by Secret Technology.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2.5 rounded-full text-xs font-semibold transition-all ${
                activeCategory === cat
                  ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/20 scale-105'
                  : 'bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 border border-white/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="glass-card flex flex-col justify-between group overflow-hidden"
            >
              <div>
                {/* Project Image Preview Header */}
                <div className="relative h-48 overflow-hidden bg-[#090d16] border-b border-white/10 flex items-center justify-center p-4">
                  <img 
                    src={project.image} 
                    alt={project.name} 
                    className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 right-3">
                    <span className="px-3 py-1 text-[10px] font-mono font-bold uppercase tracking-wider rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 backdrop-blur-md">
                      {project.category}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-lg font-bold text-white mb-2 group-hover:text-cyan-300 transition-colors line-clamp-2">
                    {project.name}
                  </h3>

                  <p className="text-xs text-gray-300 leading-relaxed mb-4 line-clamp-3">
                    {project.shortDescription}
                  </p>

                  {/* Tech Badges */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.technologies.map((t) => (
                      <span key={t} className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 text-gray-300 border border-white/10">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="p-6 pt-0">
                <button
                  onClick={() => setSelectedProjectModal(project)}
                  className="w-full py-2.5 px-4 rounded-xl bg-white/5 hover:bg-cyan-500/20 text-cyan-400 hover:text-cyan-300 text-xs font-bold transition-all border border-white/10 hover:border-cyan-500/40 flex items-center justify-center gap-2 group/btn"
                >
                  <Eye className="w-4 h-4" />
                  <span>View Project Details</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Project Case Study Modal */}
      {selectedProjectModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
          <div className="glass-panel w-full max-w-3xl p-6 md:p-8 relative bg-[#0e131f] border-cyan-500/30 max-h-[90vh] overflow-y-auto">
            
            <button
              onClick={() => setSelectedProjectModal(null)}
              className="absolute top-4 right-4 p-2 rounded-full bg-white/5 text-gray-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-2">
              <span className="px-3 py-1 text-xs font-mono font-bold uppercase rounded-full bg-cyan-500/20 text-cyan-400 border border-cyan-500/30">
                {selectedProjectModal.category}
              </span>
              <span className="text-xs text-gray-400 font-mono">Project Case Study</span>
            </div>

            <h3 className="text-2xl md:text-3xl font-extrabold text-white mb-4">
              {selectedProjectModal.name}
            </h3>

            <div className="p-4 bg-[#090d16] rounded-xl border border-white/10 mb-6">
              <img 
                src={selectedProjectModal.image} 
                alt={selectedProjectModal.name}
                className="w-full h-56 object-contain rounded-lg"
              />
            </div>

            <div className="space-y-4 mb-6">
              <h4 className="text-sm font-bold text-cyan-300 uppercase tracking-wider">Project Overview & Business Impact</h4>
              <p className="text-sm text-gray-300 leading-relaxed">
                {selectedProjectModal.fullDetails}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2">
                {selectedProjectModal.metrics.map((m, i) => (
                  <div key={i} className="p-3 bg-white/5 rounded-lg border border-white/10 text-center">
                    <span className="text-xs font-bold text-cyan-400 block">{m}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mb-6">
              <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Technologies & Stack Used</h4>
              <div className="flex flex-wrap gap-2">
                {selectedProjectModal.technologies.map((t) => (
                  <span key={t} className="px-3 py-1 bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 rounded-full text-xs font-mono font-semibold">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-white/10">
              <button
                onClick={() => setSelectedProjectModal(null)}
                className="px-4 py-2 text-xs font-semibold text-gray-400 hover:text-white"
              >
                Close
              </button>

              <button
                onClick={() => {
                  const pName = selectedProjectModal.name;
                  setSelectedProjectModal(null);
                  onSelectProject(pName);
                }}
                className="btn-primary py-2.5 px-5 text-xs font-bold"
              >
                <span>Request Similar Project</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>
        </div>
      )}
    </section>
  );
}
