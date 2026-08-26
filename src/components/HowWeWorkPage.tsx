import React, { useEffect } from 'react';
import { PageId } from '../types';
import { OPERATING_PILLARS, PROJECT_LIFECYCLE } from '../data/siteData';
import { 
  Handshake, 
  GraduationCap, 
  TrendingUp, 
  ShieldCheck, 
  Globe2, 
  Sprout, 
  ArrowRight, 
  ArrowUpRight 
} from 'lucide-react';

interface HowWeWorkPageProps {
  onNavigate: (page: PageId, anchor?: string) => void;
  targetAnchor?: string;
}

export const HowWeWorkPage: React.FC<HowWeWorkPageProps> = ({ onNavigate, targetAnchor }) => {
  const scrollToAnchor = (anchorId: string) => {
    const element = document.getElementById(anchorId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  useEffect(() => {
    if (targetAnchor) {
      const timeout = setTimeout(() => {
        scrollToAnchor(targetAnchor);
      }, 100);
      return () => clearTimeout(timeout);
    }
  }, [targetAnchor]);

  const getPillarIcon = (iconName: string) => {
    switch (iconName) {
      case 'ShieldCheck':
        return <ShieldCheck className="w-7 h-7 text-[#D9A441]" />;
      case 'Globe2':
        return <Globe2 className="w-7 h-7 text-[#D9A441]" />;
      case 'Handshake':
        return <Handshake className="w-7 h-7 text-[#D9A441]" />;
      case 'GraduationCap':
        return <GraduationCap className="w-7 h-7 text-[#D9A441]" />;
      case 'Sprout':
        return <Sprout className="w-7 h-7 text-[#D9A441]" />;
      case 'TrendingUp':
        return <TrendingUp className="w-7 h-7 text-[#D9A441]" />;
      default:
        return <Handshake className="w-7 h-7 text-[#D9A441]" />;
    }
  };

  return (
    <div id="how-we-work-page" className="pt-24 pb-20 bg-[#F9FBF9]">
      
      {/* Page Header */}
      <section className="bg-[#1B4332] text-white py-16 sm:py-20 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1800&q=80"
            alt="Nepal hills landscape"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B2219] via-[#1B4332]/90 to-[#133125]/90" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 bg-[#133125] border border-[#D9A441]/40 px-3.5 py-1 rounded-full text-xs font-semibold text-[#D9A441] mb-4">
            <span>Our Approach & Engagement Model</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white mb-2">
            How We Work
          </h1>

          {/* Quick Jump Subnav */}
          <div className="flex flex-wrap gap-2 sm:gap-3 mt-8 pt-6 border-t border-[#74A57F]/30">
            <button
              onClick={() => scrollToAnchor('operating-pillars')}
              className="text-xs sm:text-sm font-semibold bg-white/10 hover:bg-[#D9A441] hover:text-[#0B2219] text-gray-200 px-3.5 py-2 rounded-lg transition-all cursor-pointer"
            >
              1. Six Operating Principles
            </button>
            <button
              onClick={() => scrollToAnchor('project-lifecycle')}
              className="text-xs sm:text-sm font-semibold bg-white/10 hover:bg-[#D9A441] hover:text-[#0B2219] text-gray-200 px-3.5 py-2 rounded-lg transition-all cursor-pointer"
            >
              2. 6-Phase Project Lifecycle
            </button>
            <button
              onClick={() => scrollToAnchor('governance-and-standards')}
              className="text-xs sm:text-sm font-semibold bg-white/10 hover:bg-[#D9A441] hover:text-[#0B2219] text-gray-200 px-3.5 py-2 rounded-lg transition-all cursor-pointer"
            >
              3. Governance & Standards
            </button>
          </div>
        </div>
      </section>

      {/* Section 1: The 6 Operating Principles */}
      <section id="operating-pillars" className="py-16 sm:py-20 border-b border-[#EAE6DF] scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-wider text-[#1B4332] bg-[#74A57F]/20 px-3 py-1 rounded-md">
              Core Principles
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1B4332] mt-3">
              Six Principles of Every Engagement
            </h2>
            <p className="text-gray-600 text-base sm:text-lg mt-3">
              Our foundational operating framework for developing high-integrity climate projects across Nepal.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {OPERATING_PILLARS.map((pillar, idx) => (
              <div
                key={pillar.id}
                id={pillar.id}
                className="scroll-mt-28 bg-white rounded-3xl border border-gray-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between overflow-hidden"
              >
                {/* Pillar Photo Thumbnail */}
                {pillar.image && (
                  <div className="relative h-48 sm:h-52 overflow-hidden">
                    <img
                      src={pillar.image}
                      alt={pillar.imageAlt || pillar.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B2219]/90 via-[#0B2219]/30 to-transparent" />
                    
                    <div className="absolute top-4 right-4 text-xs font-bold font-mono uppercase px-3 py-1 bg-[#1B4332]/90 backdrop-blur-md text-[#FAF0D7] border border-[#74A57F]/30 rounded-full shadow">
                      Principle 0{idx + 1}
                    </div>

                    <div className="absolute bottom-4 left-6 flex items-center gap-3">
                      <div className="w-11 h-11 rounded-xl bg-[#1B4332]/90 backdrop-blur-md border border-[#74A57F]/40 flex items-center justify-center shadow-md">
                        {getPillarIcon(pillar.iconName)}
                      </div>
                      <div>
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#D9A441] block">
                          {pillar.subtitle}
                        </span>
                        <h3 className="font-serif text-lg sm:text-xl font-bold text-white leading-tight">
                          {pillar.title}
                        </h3>
                      </div>
                    </div>
                  </div>
                )}

                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                  <div>
                    {!pillar.image && (
                      <>
                        <div className="flex items-center justify-between mb-5">
                          <div className="w-12 h-12 rounded-2xl bg-[#1B4332] flex items-center justify-center shadow-md">
                            {getPillarIcon(pillar.iconName)}
                          </div>
                          <span className="text-xs font-bold font-mono uppercase px-3 py-1 bg-[#1B4332]/5 text-[#1B4332] rounded-full">
                            Principle 0{idx + 1}
                          </span>
                        </div>

                        <span className="text-xs font-bold uppercase tracking-wider text-[#D9A441] block mb-1">
                          {pillar.subtitle}
                        </span>
                        <h3 className="font-serif text-2xl font-bold text-[#1B4332] mb-3">
                          {pillar.title}
                        </h3>
                      </>
                    )}

                    <p className="text-sm text-gray-700 leading-relaxed font-normal">
                      {pillar.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-gray-100 flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#1B4332]">
                      High Integrity
                    </span>
                    <button
                      onClick={() => onNavigate('contact')}
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#D9A441] hover:text-[#C59030] cursor-pointer"
                    >
                      <span>Discuss Collaboration</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Section 2: 6-Phase Project Lifecycle Flow */}
      <section id="project-lifecycle" className="py-20 bg-white border-b border-[#EAE6DF] scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="max-w-3xl mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-[#1B4332] bg-[#74A57F]/20 px-3 py-1 rounded-md">
              Project Development Process
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1B4332] mt-3">
              From Initial Feasibility to Verified Issuance
            </h2>
            <p className="text-gray-600 text-base sm:text-lg mt-3">
              A step-by-step outline of how high-integrity carbon projects move from on-the-ground feasibility through validation, digital MRV, and community benefit distribution.
            </p>
          </div>

          {/* 6-Phase Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PROJECT_LIFECYCLE.map((step) => (
              <div 
                key={step.step}
                className="bg-[#F9FBF9] rounded-2xl border border-gray-200 p-6 sm:p-7 flex flex-col justify-between hover:shadow-md transition-shadow"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#D9A441] bg-[#1B4332] px-3 py-1 rounded-md">
                      {step.phase}
                    </span>
                    <span className="text-xs font-mono font-medium text-gray-500">
                      Step {step.step} of 6
                    </span>
                  </div>

                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#1B4332] mb-3">
                    {step.title}
                  </h3>

                  <p className="text-sm text-gray-700 leading-relaxed font-normal">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Section 3: Governance, Registries & Standards */}
      <section id="governance-and-standards" className="py-20 bg-[#F9FBF9] scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="bg-[#1B4332] text-white rounded-3xl p-8 sm:p-14 shadow-2xl border border-[#74A57F]/30">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              
              <div className="lg:col-span-7 space-y-5">
                <span className="text-xs font-bold uppercase tracking-wider text-[#D9A441]">
                  Our Standards & Verification Architecture
                </span>
                <h3 className="font-serif text-3xl sm:text-4xl font-bold text-white leading-tight">
                  Independent Verification, Zero Double-Counting
                </h3>
                <p className="text-base text-gray-200 leading-relaxed font-light">
                  We integrate directly with accredited Validation and Verification Bodies (VVBs) and align with Nepal’s Designated National Authority (DNA). This ensures that every credit generated is registered transparently and corresponds to genuine greenhouse gas reductions.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div className="bg-[#133125] p-4 rounded-xl border border-[#74A57F]/30">
                    <h5 className="font-serif font-bold text-white text-base mb-1">
                      International Registries
                    </h5>
                    <p className="text-xs text-gray-300">
                      Accredited global carbon registries and UNFCCC Article 6.2/6.4 mechanisms.
                    </p>
                  </div>
                  <div className="bg-[#133125] p-4 rounded-xl border border-[#74A57F]/30">
                    <h5 className="font-serif font-bold text-white text-base mb-1">
                      National Alignment
                    </h5>
                    <p className="text-xs text-gray-300">
                      Nepal’s Second NDC targets, MoFE guidelines, and municipal climate adaptation plans.
                    </p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 bg-[#0B2219] p-6 sm:p-8 rounded-2xl border border-[#D9A441]/40 text-center space-y-5">
                <div className="w-14 h-14 rounded-2xl bg-[#1B4332] text-[#D9A441] flex items-center justify-center mx-auto shadow-inner">
                  <ShieldCheck className="w-8 h-8" />
                </div>
                <h4 className="font-serif text-2xl font-bold text-white">
                  Partner Due Diligence
                </h4>
                <p className="text-sm text-gray-300 leading-relaxed">
                  We provide prospective funders, sovereign buyers, and institutional partners with comprehensive feasibility models, legal tenure verification, and risk matrices.
                </p>
                <button
                  onClick={() => onNavigate('contact')}
                  className="w-full bg-[#D9A441] hover:bg-[#C59030] text-[#0B2219] py-3.5 rounded-xl font-bold text-sm shadow-md transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Request Governance Documentation</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>

            </div>
          </div>

        </div>
      </section>

    </div>
  );
};
