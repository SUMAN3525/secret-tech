import React, { useState } from 'react';
import { Code, Database, BarChart2, GitBranch, Sparkles, Layers, Cpu } from 'lucide-react';

export default function TechStackSection() {
  const [activeCategory, setActiveCategory] = useState('all');

  const technologies = [
    {
      name: 'React.js',
      category: 'frontend',
      icon: '⚛️',
      color: '#61dafb',
      description: 'Modern component-based UI library for fast, reactive web interfaces.',
      tag: 'Frontend Core'
    },
    {
      name: 'Next.js',
      category: 'frontend',
      icon: '▲',
      color: '#ffffff',
      description: 'Full-stack React framework with SSR, static rendering, and API routes.',
      tag: 'Enterprise Web'
    },
    {
      name: 'Node.js',
      category: 'backend',
      icon: '🟢',
      color: '#339933',
      description: 'Scalable JavaScript runtime for fast, asynchronous backend services.',
      tag: 'Backend Engine'
    },
    {
      name: 'Express.js',
      category: 'backend',
      icon: '🚂',
      color: '#ffffff',
      description: 'Minimalist web framework for Node.js REST APIs and microservices.',
      tag: 'API Framework'
    },
    {
      name: 'MongoDB',
      category: 'backend',
      icon: '🍃',
      color: '#47a248',
      description: 'Flexible NoSQL document database for high-performance data storage.',
      tag: 'NoSQL Database'
    },
    {
      name: 'MySQL',
      category: 'backend',
      icon: '🐬',
      color: '#4479a1',
      description: 'Relational database management system for structured business data.',
      tag: 'Relational DB'
    },
    {
      name: 'JavaScript',
      category: 'frontend',
      icon: '⚡',
      color: '#f7df1e',
      description: 'Core programming language of the modern web ecosystem.',
      tag: 'Core Tech'
    },
    {
      name: 'HTML',
      category: 'frontend',
      icon: '🌐',
      color: '#e34f26',
      description: 'Semantic markup structure for accessible and SEO-optimized pages.',
      tag: 'Markup'
    },
    {
      name: 'CSS',
      category: 'frontend',
      icon: '🎨',
      color: '#1572b6',
      description: 'Advanced styling, animations, flexbox, and CSS grid layouts.',
      tag: 'Styling'
    },
    {
      name: 'Tailwind CSS',
      category: 'frontend',
      icon: '🌊',
      color: '#06b6d4',
      description: 'Utility-first CSS framework for rapid and modern UI development.',
      tag: 'Styling Framework'
    },
    {
      name: 'Power BI',
      category: 'analytics',
      icon: '📊',
      color: '#f2c811',
      description: 'Microsoft Business Intelligence tool for interactive dashboards & reports.',
      tag: 'Data BI Lead'
    },
    {
      name: 'Excel',
      category: 'analytics',
      icon: '📈',
      color: '#107c41',
      description: 'Advanced spreadsheet analysis, pivot tables, and data modeling.',
      tag: 'Data Analytics'
    },
    {
      name: 'REST APIs',
      category: 'tools',
      icon: '🔗',
      color: '#06b6d4',
      description: 'Standardized web service architecture for client-server integration.',
      tag: 'Integration'
    },
    {
      name: 'Git & GitHub',
      category: 'tools',
      icon: '🐙',
      color: '#f05032',
      description: 'Version control system for source code tracking and collaboration.',
      tag: 'DevOps & Source'
    },
  ];

  const categories = [
    { id: 'all', label: 'All Technologies' },
    { id: 'frontend', label: 'Frontend' },
    { id: 'backend', label: 'Backend & Databases' },
    { id: 'analytics', label: 'Data Analytics & Power BI' },
    { id: 'tools', label: 'Tools & APIs' },
  ];

  const filteredTechs = activeCategory === 'all' 
    ? technologies 
    : technologies.filter(t => t.category === activeCategory);

  return (
    <section id="technologies" className="section-padding relative bg-[#07090e]">
      <div className="container mx-auto px-4 md:px-8">
        
        {/* Header */}
        <div className="section-header">
          <div className="badge-tag mb-3">
            <Sparkles className="w-4 h-4 text-cyan-400" />
            <span>Modern Technology Stack</span>
          </div>
          <h2 className="section-title text-white">Technologies We Master</h2>
          <p className="section-description">
            We use industry-standard languages, frameworks, databases, and business intelligence tools to engineer high-quality digital solutions.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-5 py-2.5 rounded-full text-xs font-semibold transition-all ${
                activeCategory === cat.id
                  ? 'bg-cyan-500 text-white shadow-lg shadow-cyan-500/25 scale-105'
                  : 'bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 border border-white/10'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Grid Display */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {filteredTechs.map((tech) => (
            <div
              key={tech.name}
              className="glass-card p-5 group hover:border-cyan-500/50 transition-all duration-300"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-3xl p-2 rounded-xl bg-white/5 border border-white/10 group-hover:scale-110 transition-transform">
                  {tech.icon}
                </span>
                <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                  {tech.tag}
                </span>
              </div>

              <h3 className="text-lg font-bold text-white mb-1 group-hover:text-cyan-300 transition-colors">
                {tech.name}
              </h3>

              <p className="text-xs text-gray-400 leading-relaxed">
                {tech.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
