import React, { useState } from 'react';
import { Calculator, ArrowRight, Check, Sparkles, RefreshCw } from 'lucide-react';

export default function QuoteEstimator({ onTransferToForm }) {
  const [selectedService, setSelectedService] = useState('Web Development');
  const [selectedScale, setSelectedScale] = useState('Medium Business');
  const [selectedTimeline, setSelectedTimeline] = useState('Standard (3-4 Weeks)');
  const [selectedAddons, setSelectedAddons] = useState(['Responsive Mobile UI', 'SEO & Analytics Setup']);

  const services = [
    { name: 'Web Development', basePrice: 800 },
    { name: 'Power BI Dashboards', basePrice: 650 },
    { name: 'Data Analytics', basePrice: 700 },
    { name: 'Full-Stack Development', basePrice: 1200 },
    { name: 'UI/UX Design', basePrice: 500 },
    { name: 'Custom Software Solutions', basePrice: 1500 },
  ];

  const scales = [
    { name: 'Startup MVP', multiplier: 0.8 },
    { name: 'Medium Business', multiplier: 1.0 },
    { name: 'Enterprise Scale', multiplier: 1.6 },
  ];

  const timelines = [
    { name: 'Express (1-2 Weeks)', speedMultiplier: 1.25 },
    { name: 'Standard (3-4 Weeks)', speedMultiplier: 1.0 },
    { name: 'Comprehensive (1-2 Months)', speedMultiplier: 0.95 },
  ];

  const addonsList = [
    { name: 'Responsive Mobile UI', price: 150 },
    { name: 'SEO & Analytics Setup', price: 200 },
    { name: 'User Authentication & RBAC', price: 300 },
    { name: 'Automated Power BI Refresh', price: 250 },
    { name: 'Post-Project Support Plan', price: 350 },
  ];

  const toggleAddon = (addonName) => {
    if (selectedAddons.includes(addonName)) {
      setSelectedAddons(selectedAddons.filter(a => a !== addonName));
    } else {
      setSelectedAddons([...selectedAddons, addonName]);
    }
  };

  // Calculation Logic
  const serviceObj = services.find(s => s.name === selectedService) || services[0];
  const scaleObj = scales.find(s => s.name === selectedScale) || scales[1];
  const timelineObj = timelines.find(t => t.name === selectedTimeline) || timelines[1];
  const addonsTotal = selectedAddons.reduce((acc, name) => {
    const item = addonsList.find(a => a.name === name);
    return acc + (item ? item.price : 0);
  }, 0);

  const estimatedTotal = Math.round((serviceObj.basePrice * scaleObj.multiplier * timelineObj.speedMultiplier) + addonsTotal);

  const handleApplyToContact = () => {
    const summary = `Estimated Quote for ${selectedService} (${selectedScale}). Timeline: ${selectedTimeline}. Add-ons: ${selectedAddons.join(', ')}. Calculated Estimate: ~$${estimatedTotal}`;
    onTransferToForm({
      service: selectedService,
      description: summary,
      budget: estimatedTotal < 1000 ? '$500 - $1,500' : (estimatedTotal < 3000 ? '$1,500 - $5,000' : '$5,000+')
    });
  };

  return (
    <section id="quote-estimator" className="section-padding relative bg-[#090d16]/90 border-t border-b border-white/5">
      <div className="container mx-auto px-4 md:px-8">
        
        {/* Header */}
        <div className="section-header">
          <div className="badge-tag mb-3">
            <Calculator className="w-4 h-4 text-cyan-400" />
            <span>Interactive Estimator</span>
          </div>
          <h2 className="section-title text-white">Project Scope & Quote Calculator</h2>
          <p className="section-description">
            Customize your project parameters below to get an instant scope estimate, then transfer your choices directly to our contact team.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start max-w-5xl mx-auto">
          
          {/* Left Inputs Controls */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Step 1: Service */}
            <div className="glass-panel p-5">
              <label className="text-xs font-bold uppercase tracking-wider text-cyan-400 block mb-3">
                1. Select Core Service Required
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {services.map((s) => (
                  <button
                    key={s.name}
                    onClick={() => setSelectedService(s.name)}
                    className={`p-3 rounded-xl text-xs font-semibold text-left transition-all border ${
                      selectedService === s.name
                        ? 'bg-cyan-500/20 border-cyan-500 text-cyan-300'
                        : 'bg-white/5 border-white/5 text-gray-400 hover:text-white'
                    }`}
                  >
                    {s.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Scale */}
            <div className="glass-panel p-5">
              <label className="text-xs font-bold uppercase tracking-wider text-cyan-400 block mb-3">
                2. Project Scale & Complexity
              </label>
              <div className="grid grid-cols-3 gap-2">
                {scales.map((sc) => (
                  <button
                    key={sc.name}
                    onClick={() => setSelectedScale(sc.name)}
                    className={`p-3 rounded-xl text-xs font-semibold text-center transition-all border ${
                      selectedScale === sc.name
                        ? 'bg-cyan-500/20 border-cyan-500 text-cyan-300'
                        : 'bg-white/5 border-white/5 text-gray-400 hover:text-white'
                    }`}
                  >
                    {sc.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Step 3: Timeline */}
            <div className="glass-panel p-5">
              <label className="text-xs font-bold uppercase tracking-wider text-cyan-400 block mb-3">
                3. Expected Timeline & Speed
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {timelines.map((t) => (
                  <button
                    key={t.name}
                    onClick={() => setSelectedTimeline(t.name)}
                    className={`p-3 rounded-xl text-xs font-semibold text-center transition-all border ${
                      selectedTimeline === t.name
                        ? 'bg-cyan-500/20 border-cyan-500 text-cyan-300'
                        : 'bg-white/5 border-white/5 text-gray-400 hover:text-white'
                    }`}
                  >
                    {t.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Step 4: Addons */}
            <div className="glass-panel p-5">
              <label className="text-xs font-bold uppercase tracking-wider text-cyan-400 block mb-3">
                4. Recommended Feature Add-ons
              </label>
              <div className="space-y-2">
                {addonsList.map((addon) => {
                  const isChecked = selectedAddons.includes(addon.name);
                  return (
                    <div
                      key={addon.name}
                      onClick={() => toggleAddon(addon.name)}
                      className={`p-3 rounded-xl text-xs font-medium flex items-center justify-between cursor-pointer border transition-all ${
                        isChecked
                          ? 'bg-cyan-500/10 border-cyan-500/40 text-white'
                          : 'bg-white/5 border-white/5 text-gray-400 hover:text-gray-200'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <div className={`w-4 h-4 rounded flex items-center justify-center border ${
                          isChecked ? 'bg-cyan-500 border-cyan-400 text-black' : 'border-gray-600'
                        }`}>
                          {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                        </div>
                        <span>{addon.name}</span>
                      </div>
                      <span className="font-mono text-cyan-400">+${addon.price}</span>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>

          {/* Right Estimate Output Card */}
          <div className="lg:col-span-5 sticky top-28">
            <div className="glass-panel p-6 border-cyan-500/40 shadow-2xl relative">
              <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-4">
                <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest font-bold">Scope Summary</span>
                <Sparkles className="w-4 h-4 text-cyan-400" />
              </div>

              <div className="space-y-3 text-xs text-gray-300 mb-6">
                <div className="flex items-center justify-between py-1 border-b border-white/5">
                  <span className="text-gray-400">Core Service:</span>
                  <span className="font-semibold text-white">{selectedService}</span>
                </div>
                <div className="flex items-center justify-between py-1 border-b border-white/5">
                  <span className="text-gray-400">Scale Tier:</span>
                  <span className="font-semibold text-white">{selectedScale}</span>
                </div>
                <div className="flex items-center justify-between py-1 border-b border-white/5">
                  <span className="text-gray-400">Timeline:</span>
                  <span className="font-semibold text-white">{selectedTimeline}</span>
                </div>
                <div className="py-1">
                  <span className="text-gray-400 block mb-1">Add-ons ({selectedAddons.length}):</span>
                  <div className="flex flex-wrap gap-1">
                    {selectedAddons.map(a => (
                      <span key={a} className="px-2 py-0.5 bg-white/5 rounded text-[10px] text-cyan-300">
                        {a}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Price Highlight */}
              <div className="bg-[#090d16] p-4 rounded-xl border border-white/10 text-center mb-6">
                <span className="text-[11px] text-gray-400 uppercase tracking-wider block">Estimated Investment Range</span>
                <span className="text-3xl font-extrabold font-heading text-cyan-400 block my-1">
                  ~${estimatedTotal.toLocaleString()} USD
                </span>
                <span className="text-[10px] text-gray-400">Final quote locked after project discussion step</span>
              </div>

              <button
                onClick={handleApplyToContact}
                className="btn-primary w-full py-3.5 text-sm font-bold flex items-center justify-center gap-2"
              >
                <span>Send Estimate to Contact Form</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
