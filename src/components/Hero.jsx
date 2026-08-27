import React, { useState } from 'react';
import { ArrowRight, BarChart2, Code2, Database, Sparkles, CheckCircle2, ShieldCheck, Zap, Layers } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

const analyticsData = [
  { month: 'Jan', revenue: 42000, conversion: 68, activeUsers: 1420 },
  { month: 'Feb', revenue: 58000, conversion: 74, activeUsers: 1890 },
  { month: 'Mar', revenue: 64000, conversion: 82, activeUsers: 2400 },
  { month: 'Apr', revenue: 89000, conversion: 88, activeUsers: 3100 },
  { month: 'May', revenue: 105000, conversion: 93, activeUsers: 4250 },
  { month: 'Jun', revenue: 128000, conversion: 96, activeUsers: 5400 },
];

export default function Hero({ onOpenQuote }) {
  const [activeTab, setActiveTab] = useState('powerbi');

  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
      {/* Glow Effects */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-cyan-500/20 to-purple-600/20 blur-[130px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text Column */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Tag Badge */}
            <div className="badge-tag">
              <Sparkles className="w-4 h-4 text-cyan-400" />
              <span>Service-Based Technology Partner</span>
            </div>

            {/* Headline */}
            <div className="space-y-3">
              <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white leading-none">
                Build. <span className="gradient-text">Analyze.</span> Grow.
              </h1>
              <h2 className="text-xl md:text-3xl font-semibold text-cyan-300">
                Technology Solutions Built Around Your Business.
              </h2>
            </div>

            {/* Overview Description */}
            <p className="text-base md:text-lg text-gray-300 leading-relaxed max-w-2xl">
              At <strong className="text-white font-semibold">Secret Technology</strong>, we transform client requirements into reliable, scalable, and business-focused digital solutions. Whether you need a modern website, custom web application, data analytics solution, or interactive Power BI dashboard, our team helps you turn your requirements into reality.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <button
                onClick={onOpenQuote}
                className="btn-primary"
              >
                <span>Get a Project Quote</span>
                <ArrowRight className="w-5 h-5" />
              </button>

              <a
                href="#contact"
                className="btn-secondary"
              >
                <span>Contact Us</span>
              </a>
            </div>

            {/* Highlights Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-white/10">
              <div className="space-y-1">
                <p className="text-2xl md:text-3xl font-extrabold text-white font-heading">100%</p>
                <p className="text-xs text-gray-400 font-medium">Custom Solutions</p>
              </div>
              <div className="space-y-1">
                <p className="text-2xl md:text-3xl font-extrabold text-cyan-400 font-heading">150+</p>
                <p className="text-xs text-gray-400 font-medium">Projects Delivered</p>
              </div>
              <div className="space-y-1">
                <p className="text-2xl md:text-3xl font-extrabold text-purple-400 font-heading">50+</p>
                <p className="text-xs text-gray-400 font-medium">Power BI Reports</p>
              </div>
              <div className="space-y-1">
                <p className="text-2xl md:text-3xl font-extrabold text-emerald-400 font-heading">24/7</p>
                <p className="text-xs text-gray-400 font-medium">Post-Project Support</p>
              </div>
            </div>

          </div>

          {/* Right Interactive Dashboard Graphic Column */}
          <div className="lg:col-span-5">
            <div className="glass-panel p-5 md:p-6 shadow-2xl border-cyan-500/20 relative group">
              
              {/* Top Bar Tabs */}
              <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-5">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-rose-500" />
                  <div className="w-3 h-3 rounded-full bg-amber-500" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500" />
                  <span className="ml-2 text-xs font-mono text-gray-400">SecretTech Analytics Suite v3.4</span>
                </div>

                <div className="flex items-center gap-1 bg-white/5 p-1 rounded-lg">
                  <button
                    onClick={() => setActiveTab('powerbi')}
                    className={`px-3 py-1 text-xs font-semibold rounded-md transition-all ${
                      activeTab === 'powerbi' ? 'bg-cyan-500 text-white' : 'text-gray-400 hover:text-white'
                    }`}
                  >
                    Power BI
                  </button>
                  <button
                    onClick={() => setActiveTab('web')}
                    className={`px-3 py-1 text-xs font-semibold rounded-md transition-all ${
                      activeTab === 'web' ? 'bg-cyan-500 text-white' : 'text-gray-400 hover:text-white'
                    }`}
                  >
                    Web App
                  </button>
                </div>
              </div>

              {/* KPI Mini Header */}
              <div className="grid grid-cols-2 gap-3 mb-5">
                <div className="bg-[#090d16] p-3 rounded-xl border border-white/5">
                  <span className="text-xs text-gray-400">Client Revenue Insights</span>
                  <div className="text-lg font-bold text-cyan-400 flex items-center justify-between mt-1">
                    <span>$128,000</span>
                    <span className="text-[10px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">+24.5%</span>
                  </div>
                </div>
                <div className="bg-[#090d16] p-3 rounded-xl border border-white/5">
                  <span className="text-xs text-gray-400">App Performance SLA</span>
                  <div className="text-lg font-bold text-purple-400 flex items-center justify-between mt-1">
                    <span>99.98%</span>
                    <span className="text-[10px] text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded">Optimal</span>
                  </div>
                </div>
              </div>

              {/* Live Interactive Chart */}
              <div className="bg-[#090d16] p-4 rounded-xl border border-white/5 h-56 mb-4">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-medium text-gray-300 flex items-center gap-2">
                    <BarChart2 className="w-4 h-4 text-cyan-400" />
                    {activeTab === 'powerbi' ? 'Interactive Power BI Report Metric' : 'Full-Stack Web App Traffic'}
                  </span>
                  <span className="text-[10px] font-mono text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded-full">LIVE DEMO</span>
                </div>
                <ResponsiveContainer width="100%" height="80%">
                  {activeTab === 'powerbi' ? (
                    <AreaChart data={analyticsData}>
                      <defs>
                        <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.6}/>
                          <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <XAxis dataKey="month" stroke="#6b7280" fontSize={11} tickLine={false} />
                      <YAxis stroke="#6b7280" fontSize={10} tickLine={false} hide />
                      <Tooltip contentStyle={{ background: '#0f172a', borderColor: '#06b6d4', borderRadius: '8px', fontSize: '12px' }} />
                      <Area type="monotone" dataKey="revenue" stroke="#06b6d4" strokeWidth={2} fillOpacity={1} fill="url(#colorRev)" />
                    </AreaChart>
                  ) : (
                    <BarChart data={analyticsData}>
                      <XAxis dataKey="month" stroke="#6b7280" fontSize={11} tickLine={false} />
                      <YAxis stroke="#6b7280" fontSize={10} tickLine={false} hide />
                      <Tooltip contentStyle={{ background: '#0f172a', borderColor: '#6366f1', borderRadius: '8px', fontSize: '12px' }} />
                      <Bar dataKey="activeUsers" fill="#6366f1" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  )}
                </ResponsiveContainer>
              </div>

              {/* Bottom Card Footer info */}
              <div className="flex items-center justify-between text-xs text-gray-400 bg-white/5 p-3 rounded-lg">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>Enterprise Security & Data Encryption</span>
                </div>
                <span className="font-semibold text-white">Secret Tech Standard</span>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
