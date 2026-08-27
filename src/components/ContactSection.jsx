import React, { useState } from 'react';
import { Phone, Mail, Send, CheckCircle2, MessageSquare, Sparkles, X, Clock, ShieldCheck, Download, FileText } from 'lucide-react';

export default function ContactSection({ prefilledData }) {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    company: '',
    serviceRequired: 'Web Development',
    projectDescription: '',
    budget: '$1,500 - $5,000',
  });

  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [ticketNumber, setTicketNumber] = useState('');

  // PDF Generator Function
  const downloadPDF = (ticket, data) => {
    try {
      let doc;
      if (window.jspdf && window.jspdf.jsPDF) {
        doc = new window.jspdf.jsPDF();
      } else {
        window.print();
        return;
      }

      // Title & Header Banner
      doc.setFillColor(14, 19, 31);
      doc.rect(0, 0, 210, 42, 'F');

      doc.setTextColor(6, 182, 212);
      doc.setFontSize(22);
      doc.setFont('helvetica', 'bold');
      doc.text('SECRET TECHNOLOGY', 15, 20);

      doc.setTextColor(255, 255, 255);
      doc.setFontSize(10);
      doc.setFont('helvetica', 'normal');
      doc.text('Client Project Request & Specification Sheet', 15, 28);
      doc.text(`Ticket Ref: ${ticket}`, 140, 20);
      doc.text(`Date: ${new Date().toLocaleDateString()}`, 140, 28);

      // Section 1: Client Information
      doc.setFillColor(240, 244, 248);
      doc.rect(15, 50, 180, 45, 'F');
      
      doc.setTextColor(14, 19, 31);
      doc.setFontSize(13);
      doc.setFont('helvetica', 'bold');
      doc.text('1. CLIENT INFORMATION', 20, 60);

      doc.setFontSize(10);
      doc.setFont('helvetica', 'normal');
      doc.text(`Full Name: ${data.fullName}`, 20, 70);
      doc.text(`Email Address: ${data.email}`, 20, 77);
      doc.text(`Phone / WhatsApp: ${data.phone}`, 20, 84);
      doc.text(`Company Name: ${data.company || 'N/A'}`, 110, 70);

      // Section 2: Technical Parameters
      doc.setFillColor(240, 244, 248);
      doc.rect(15, 102, 180, 35, 'F');

      doc.setFontSize(13);
      doc.setFont('helvetica', 'bold');
      doc.text('2. PROJECT PARAMETERS', 20, 112);

      doc.setFontSize(10);
      doc.setFont('helvetica', 'normal');
      doc.text(`Service Required: ${data.serviceRequired}`, 20, 122);
      doc.text(`Budget Range: ${data.budget}`, 110, 122);

      // Section 3: Requirements Description
      doc.setFontSize(13);
      doc.setFont('helvetica', 'bold');
      doc.text('3. PROJECT DESCRIPTION & REQUIREMENTS', 15, 150);

      doc.setFontSize(10);
      doc.setFont('helvetica', 'normal');
      const lines = doc.splitTextToSize(data.projectDescription || 'No additional notes.', 180);
      doc.text(lines, 15, 160);

      // Footer Box
      doc.setFillColor(9, 13, 22);
      doc.rect(0, 270, 210, 27, 'F');
      doc.setTextColor(255, 255, 255);
      doc.setFontSize(9);
      doc.text('Secret Technology • Phone/WhatsApp: 8864031980 • Email: sumanrowl32@gmail.com', 15, 283);

      doc.save(`SecretTech_ProjectRequest_${ticket}.pdf`);
    } catch (e) {
      console.error('PDF generation error:', e);
    }
  };

  // If prefilled data changes from quote estimator
  React.useEffect(() => {
    if (prefilledData) {
      setFormData(prev => ({
        ...prev,
        serviceRequired: prefilledData.service || prev.serviceRequired,
        projectDescription: prefilledData.description ? `${prev.projectDescription}\n[Calculated Scope]: ${prefilledData.description}` : prev.projectDescription,
        budget: prefilledData.budget || prev.budget,
      }));
    }
  }, [prefilledData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const generatedTicket = 'ST-' + Math.floor(100000 + Math.random() * 900000);
    setTicketNumber(generatedTicket);

    try {
      // Send request payload directly to sumanrowl32@gmail.com via FormSubmit endpoint
      await fetch('https://formsubmit.co/ajax/sumanrowl32@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify({
          _subject: `New Project Request [${generatedTicket}] - ${formData.fullName}`,
          TicketNumber: generatedTicket,
          FullName: formData.fullName,
          Email: formData.email,
          Phone: formData.phone,
          Company: formData.company || 'N/A',
          ServiceRequired: formData.serviceRequired,
          Budget: formData.budget,
          ProjectDescription: formData.projectDescription,
          PDF_Format_Summary: `Ticket: ${generatedTicket} | Client: ${formData.fullName} | Service: ${formData.serviceRequired} | Phone: ${formData.phone} | Details: ${formData.projectDescription}`
        }),
      });
    } catch (err) {
      console.log('Direct submission fallback triggered:', err);
    } finally {
      setIsSubmitting(false);
      setSubmitted(true);
      // Auto-trigger PDF download for client record
      downloadPDF(generatedTicket, formData);
    }
  };

  return (
    <section id="contact" className="section-padding relative bg-[#07090e]">
      <div className="container mx-auto px-4 md:px-8">
        
        {/* Header */}
        <div className="section-header">
          <div className="badge-tag mb-3">
            <Sparkles className="w-4 h-4 text-cyan-400" />
            <span>Direct Project Inquiry</span>
          </div>
          <h2 className="section-title text-white">Let's Work Together</h2>
          <p className="section-description">
            Ready to turn your requirements into a working digital product? Reach out to Secret Technology via phone, WhatsApp, email, or by filling out the project request form below.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 max-w-6xl mx-auto">
          
          {/* Left Info Column */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="glass-panel p-6 border-cyan-500/30">
              <div className="flex items-center gap-3 mb-4">
                <img src="/logo.png" alt="Secret Tech" className="w-10 h-10 object-contain" />
                <div>
                  <h3 className="text-xl font-extrabold text-white">Secret Technology</h3>
                  <span className="text-xs text-cyan-400 font-mono">Service-Based Technology Agency</span>
                </div>
              </div>

              <p className="text-xs text-gray-300 leading-relaxed mb-6">
                Our team handles your software, website, dashboard, or analytics project from planning and engineering to quality assurance and final delivery.
              </p>

              {/* Direct Channels */}
              <div className="space-y-3">
                
                {/* Phone / WhatsApp */}
                <a
                  href="https://wa.me/918864031980"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 rounded-xl bg-[#090d16] border border-white/10 hover:border-emerald-500/50 transition-all group"
                >
                  <div className="w-10 h-10 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs text-gray-400 uppercase tracking-wider block">Phone / WhatsApp</span>
                    <span className="text-base font-bold text-white group-hover:text-emerald-400 transition-colors">
                      8864031980
                    </span>
                  </div>
                </a>

                {/* Email */}
                <a
                  href="mailto:sumanrowl32@gmail.com"
                  className="flex items-center gap-4 p-4 rounded-xl bg-[#090d16] border border-white/10 hover:border-cyan-500/50 transition-all group"
                >
                  <div className="w-10 h-10 rounded-lg bg-cyan-500/20 text-cyan-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs text-gray-400 uppercase tracking-wider block">Email Address</span>
                    <span className="text-base font-bold text-white group-hover:text-cyan-400 transition-colors">
                      sumanrowl32@gmail.com
                    </span>
                  </div>
                </a>

              </div>

              {/* Service SLA Highlights */}
              <div className="mt-6 pt-6 border-t border-white/10 space-y-3">
                <div className="flex items-center gap-2 text-xs text-gray-300">
                  <Clock className="w-4 h-4 text-cyan-400" />
                  <span>Rapid Response: Guaranteed within 2-4 business hours</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-gray-300">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>Strict NDA & Intellectual Property Protection</span>
                </div>
              </div>

            </div>

          </div>

          {/* Right Contact Form Column */}
          <div className="lg:col-span-7">
            <div className="glass-panel p-6 md:p-8 border-cyan-500/30">
              <h3 className="text-xl font-bold text-white mb-2">Submit Project Request</h3>
              <p className="text-xs text-gray-400 mb-6">
                Fill out your project specifications below to receive an official proposal and technical timeline.
              </p>

              <form onSubmit={handleSubmit} className="space-y-4">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Full Name */}
                  <div>
                    <label className="text-xs font-semibold text-gray-300 block mb-1">
                      Full Name <span className="text-rose-400">*</span>
                    </label>
                    <input
                      type="text"
                      name="fullName"
                      required
                      value={formData.fullName}
                      onChange={handleChange}
                      placeholder="e.g. Rahul Sharma"
                      className="w-full px-4 py-3 rounded-xl bg-[#090d16] border border-white/10 text-white text-xs focus:outline-none focus:border-cyan-500"
                    />
                  </div>

                  {/* Email Address */}
                  <div>
                    <label className="text-xs font-semibold text-gray-300 block mb-1">
                      Email Address <span className="text-rose-400">*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="e.g. rahul@company.com"
                      className="w-full px-4 py-3 rounded-xl bg-[#090d16] border border-white/10 text-white text-xs focus:outline-none focus:border-cyan-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Phone Number */}
                  <div>
                    <label className="text-xs font-semibold text-gray-300 block mb-1">
                      Phone Number <span className="text-rose-400">*</span>
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="e.g. 8864031980"
                      className="w-full px-4 py-3 rounded-xl bg-[#090d16] border border-white/10 text-white text-xs focus:outline-none focus:border-cyan-500"
                    />
                  </div>

                  {/* Company Name */}
                  <div>
                    <label className="text-xs font-semibold text-gray-300 block mb-1">
                      Company Name
                    </label>
                    <input
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      placeholder="e.g. Secret Technologies Ltd"
                      className="w-full px-4 py-3 rounded-xl bg-[#090d16] border border-white/10 text-white text-xs focus:outline-none focus:border-cyan-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Service Required */}
                  <div>
                    <label className="text-xs font-semibold text-gray-300 block mb-1">
                      Service Required <span className="text-rose-400">*</span>
                    </label>
                    <select
                      name="serviceRequired"
                      value={formData.serviceRequired}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl bg-[#090d16] border border-white/10 text-white text-xs focus:outline-none focus:border-cyan-500"
                    >
                      <option value="Web Development">Web Development</option>
                      <option value="Data Analytics">Data Analytics</option>
                      <option value="Power BI Dashboard Development">Power BI Dashboard Development</option>
                      <option value="Full-Stack Development">Full-Stack Development</option>
                      <option value="Frontend Development">Frontend Development</option>
                      <option value="Backend Development">Backend Development</option>
                      <option value="UI/UX Design">UI/UX Design</option>
                      <option value="Custom Software Development">Custom Software Development</option>
                      <option value="Website Maintenance & Support">Website Maintenance & Support</option>
                    </select>
                  </div>

                  {/* Budget */}
                  <div>
                    <label className="text-xs font-semibold text-gray-300 block mb-1">
                      Project Budget Range
                    </label>
                    <select
                      name="budget"
                      value={formData.budget}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl bg-[#090d16] border border-white/10 text-white text-xs focus:outline-none focus:border-cyan-500"
                    >
                      <option value="Under $500">Under $500</option>
                      <option value="$500 - $1,500">$500 - $1,500</option>
                      <option value="$1,500 - $5,000">$1,500 - $5,000</option>
                      <option value="$5,000+">$5,000+</option>
                    </select>
                  </div>
                </div>

                {/* Project Description */}
                <div>
                  <label className="text-xs font-semibold text-gray-300 block mb-1">
                    Project Description & Requirements <span className="text-rose-400">*</span>
                  </label>
                  <textarea
                    name="projectDescription"
                    required
                    rows={4}
                    value={formData.projectDescription}
                    onChange={handleChange}
                    placeholder="Describe your project goals, key features, target timeline, or data sources..."
                    className="w-full px-4 py-3 rounded-xl bg-[#090d16] border border-white/10 text-white text-xs focus:outline-none focus:border-cyan-500"
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-primary w-full py-4 font-bold text-sm flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <span>Transmitting Request...</span>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Submit Project Request</span>
                    </>
                  )}
                </button>

              </form>

            </div>
          </div>

        </div>

      </div>

      {/* Submission Success Confirmation Modal */}
      {submitted && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fadeIn">
          <div className="glass-panel w-full max-w-lg p-6 md:p-8 relative bg-[#0e131f] border-emerald-500/40 text-center">
            
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/50 flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <h3 className="text-2xl font-extrabold text-white mb-2">Request Received!</h3>
            <p className="text-xs text-gray-300 leading-relaxed mb-4">
              Thank you, <strong className="text-white">{formData.fullName}</strong>. Your project request has been logged under reference ticket:
            </p>

            <div className="bg-[#090d16] p-3 rounded-xl border border-white/10 font-mono text-cyan-400 font-bold text-lg mb-4">
              {ticketNumber}
            </div>

            <div className="text-left bg-white/5 p-4 rounded-xl border border-white/5 space-y-2 text-xs text-gray-300 mb-6">
              <div><strong className="text-white">Selected Service:</strong> {formData.serviceRequired}</div>
              <div><strong className="text-white">Contact Phone:</strong> {formData.phone}</div>
              <div><strong className="text-white">Target Budget:</strong> {formData.budget}</div>
              <div><strong className="text-white">Email Dispatch:</strong> Sent to sumanrowl32@gmail.com</div>
            </div>

            <p className="text-xs text-gray-400 mb-6">
              Our engineering team at <strong className="text-white">Secret Technology</strong> will review your requirements and respond via email/WhatsApp within 2-4 hours.
            </p>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => downloadPDF(ticketNumber, formData)}
                className="flex-1 py-3 px-4 rounded-xl bg-cyan-500/20 border border-cyan-500/40 text-cyan-300 hover:bg-cyan-500/30 text-xs font-bold transition-all flex items-center justify-center gap-2"
              >
                <Download className="w-4 h-4" />
                <span>Download Request PDF</span>
              </button>

              <button
                onClick={() => {
                  setSubmitted(false);
                  setFormData({
                    fullName: '',
                    email: '',
                    phone: '',
                    company: '',
                    serviceRequired: 'Web Development',
                    projectDescription: '',
                    budget: '$1,500 - $5,000',
                  });
                }}
                className="btn-primary flex-1 py-3 text-xs font-bold"
              >
                Done / Close
              </button>
            </div>

          </div>
        </div>
      )}
    </section>
  );
}

