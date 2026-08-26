import React, { useState } from 'react';
import { PageId, ContactFormData } from '../types';
import { COMPANY_INFO } from '../data/siteData';
import { 
  MapPin, 
  Send, 
  CheckCircle2, 
  Handshake, 
  Building, 
  ShieldCheck, 
  ArrowRight, 
  Sparkles 
} from 'lucide-react';

interface ContactPageProps {
  onNavigate: (page: PageId) => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ onNavigate }) => {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    organization: '',
    email: '',
    interest: 'Funding partnership',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate swift professional submission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 800);
  };

  const handleReset = () => {
    setSubmitted(false);
    setFormData({
      name: '',
      organization: '',
      email: '',
      interest: 'Funding partnership',
      message: ''
    });
  };

  return (
    <div id="contact-page" className="pt-24 pb-20 bg-[#F9FBF9]">
      
      {/* Header Banner */}
      <section className="bg-[#1B4332] text-white py-16 sm:py-20 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1800&q=80"
            alt="Kathmandu valley landscape"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B2219] via-[#1B4332]/90 to-[#133125]/90" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 bg-[#133125] border border-[#D9A441]/40 px-3.5 py-1 rounded-full text-xs font-semibold text-[#D9A441] mb-4">
            <span>Partnership Inquiries & Institutional Engagement</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white mb-6">
            Partner With Us
          </h1>
          <p className="text-lg sm:text-xl text-gray-200 font-light max-w-3xl leading-relaxed">
            We welcome partnerships with governments, international organizations, community forest user groups, and financial institutions to structure high-integrity carbon projects in Nepal.
          </p>
        </div>
      </section>

      {/* Main Form & Contact Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Interactive Contact Form */}
          <div className="lg:col-span-7 bg-white rounded-3xl border border-gray-200 shadow-xl p-8 sm:p-12">
            
            <div className="mb-8">
              <span className="text-xs font-bold uppercase tracking-wider text-[#D9A441] bg-[#1B4332] px-3 py-1 rounded-md">
                Direct Dialogue
              </span>
              <h2 className="font-serif text-3xl font-bold text-[#1B4332] mt-3">
                Send a Partnership Inquiry
              </h2>
              <p className="text-sm text-gray-600 mt-2">
                Fill in the details below and our leadership team in Kathmandu will get back to you promptly.
              </p>
            </div>

            {submitted ? (
              <div className="bg-[#1B4332]/5 border-2 border-[#74A57F] rounded-2xl p-8 text-center space-y-4 animate-in fade-in zoom-in-95 duration-300">
                <div className="w-16 h-16 bg-[#1B4332] text-[#D9A441] rounded-full flex items-center justify-center mx-auto shadow-md">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="font-serif text-2xl font-bold text-[#1B4332]">
                  Thank You for Reaching Out
                </h3>
                <p className="text-sm text-gray-700 max-w-md mx-auto leading-relaxed">
                  Your inquiry regarding <strong className="text-[#1B4332]">{formData.interest}</strong> has been received by Nepal Carbon Futures. Our team will review your proposal and respond within 1–2 business days.
                </p>
                <div className="pt-4">
                  <button
                    onClick={handleReset}
                    className="bg-[#1B4332] hover:bg-[#0B2219] text-white px-6 py-2.5 rounded-xl text-sm font-semibold transition-colors"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Name */}
                  <div>
                    <label htmlFor="name-input" className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-2">
                      Full Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="name-input"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Dr. Jane Smith"
                      className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-[#1B4332] focus:ring-2 focus:ring-[#74A57F]/30 text-sm outline-none transition-all"
                    />
                  </div>

                  {/* Organization */}
                  <div>
                    <label htmlFor="org-input" className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-2">
                      Organization / Entity <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="org-input"
                      type="text"
                      required
                      value={formData.organization}
                      onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                      placeholder="e.g. Climate Fund / Municipality"
                      className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-[#1B4332] focus:ring-2 focus:ring-[#74A57F]/30 text-sm outline-none transition-all"
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="email-input" className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-2">
                    Official Email Address <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="email-input"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="e.g. name@organization.org"
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-[#1B4332] focus:ring-2 focus:ring-[#74A57F]/30 text-sm outline-none transition-all"
                  />
                </div>

                {/* Dropdown for Interest */}
                <div>
                  <label htmlFor="interest-select" className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-2">
                    I am interested in: <span className="text-red-500">*</span>
                  </label>
                  <select
                    id="interest-select"
                    value={formData.interest}
                    onChange={(e) => setFormData({ ...formData, interest: e.target.value as any })}
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-[#1B4332] focus:ring-2 focus:ring-[#74A57F]/30 text-sm outline-none transition-all bg-white"
                  >
                    <option value="Funding partnership">Funding partnership / Climate Finance</option>
                    <option value="Technical collaboration">Technical collaboration / Project Origination</option>
                    <option value="Government/PPP engagement">Government / PPP engagement</option>
                    <option value="Other">Other / General Inquiry</option>
                  </select>
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="message-input" className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-2">
                    Project Concept or Message <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    id="message-input"
                    rows={5}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Please outline your objectives, geographic focus in Nepal, or specific collaboration timeline..."
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-[#1B4332] focus:ring-2 focus:ring-[#74A57F]/30 text-sm outline-none transition-all resize-y"
                  />
                </div>

                {/* Submit Button */}
                <div>
                  <button
                    id="submit-contact-btn"
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-[#D9A441] hover:bg-[#C59030] text-[#0B2219] py-4 rounded-xl font-bold text-base shadow-lg hover:shadow-xl transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <span>Sending inquiry...</span>
                    ) : (
                      <>
                        <span>Submit Partnership Inquiry</span>
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>
                  <p className="text-[11px] text-gray-400 text-center mt-3">
                    Your details remain strictly confidential and will only be used for direct institutional communications.
                  </p>
                </div>

              </form>
            )}

          </div>

          {/* Right Column: Direct Details & Kathmandu Map Card */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Direct Contact Card */}
            <div className="bg-[#1B4332] text-white rounded-3xl p-8 shadow-xl border border-[#74A57F]/30 space-y-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#D9A441] block mb-1">
                  Contact Information
                </span>
                <h3 className="font-serif text-2xl font-bold text-white">
                  Kathmandu Headquarters
                </h3>
              </div>

              <div className="space-y-4 text-sm text-gray-200">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-[#133125] flex items-center justify-center text-[#D9A441] shrink-0 mt-0.5 border border-[#74A57F]/30">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <strong className="text-white block text-sm">Physical Office:</strong>
                    <span>Buddhanagar, Kathmandu, Bagmati Province, Nepal</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Stylized Kathmandu Map Card */}
            <div className="bg-white rounded-3xl border border-gray-200 shadow-md p-6 overflow-hidden space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-serif text-lg font-bold text-[#1B4332]">
                    Location Reference
                  </h4>
                  <p className="text-xs text-gray-500">
                    Buddhanagar, Kathmandu (Near Bagmati Corridor)
                  </p>
                </div>
                <span className="text-[11px] bg-[#1B4332]/10 text-[#1B4332] font-semibold px-2.5 py-1 rounded-md">
                  Kathmandu 44600
                </span>
              </div>

              {/* Map Canvas Visual */}
              <div className="relative h-48 rounded-2xl overflow-hidden bg-[#1B4332]/10 border border-gray-200 flex items-center justify-center">
                <img
                  src="https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=800&q=80"
                  alt="Kathmandu valley overview"
                  className="w-full h-full object-cover opacity-40"
                />
                <div className="absolute inset-0 bg-[#1B4332]/40" />

                {/* Animated Map Pin Pinpoint */}
                <div className="relative z-10 bg-[#1B4332] text-white p-3 rounded-2xl shadow-2xl border-2 border-[#D9A441] flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-[#D9A441] animate-ping" />
                  <div>
                    <span className="text-xs font-bold block text-white">Nepal Carbon Futures</span>
                    <span className="text-[10px] text-gray-200">Buddhanagar, Kathmandu</span>
                  </div>
                </div>
              </div>

              <div className="text-xs text-gray-600 pt-1">
                Located centrally in Kathmandu with direct access to national ministries, environmental research institutes, and alternative energy development hubs.
              </div>
            </div>

          </div>

        </div>
      </div>

    </div>
  );
};
