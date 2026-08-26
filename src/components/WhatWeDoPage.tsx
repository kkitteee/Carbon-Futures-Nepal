import React, { useEffect } from 'react';
import { PageId, ServiceArea } from '../types';
import { SERVICE_AREAS } from '../data/siteData';
import { 
  ShieldCheck, 
  Zap, 
  Sprout, 
  Trees, 
  CheckCircle2, 
  ArrowUpRight, 
  ArrowRight, 
  Layers, 
  Globe, 
  Sparkles,
  BarChart3,
  HeartHandshake
} from 'lucide-react';

interface WhatWeDoPageProps {
  onNavigate: (page: PageId, anchor?: string) => void;
  targetAnchor?: string;
}

export const WhatWeDoPage: React.FC<WhatWeDoPageProps> = ({ onNavigate, targetAnchor }) => {
  useEffect(() => {
    if (targetAnchor) {
      const element = document.getElementById(targetAnchor);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [targetAnchor]);

  const getServiceIcon = (iconName: string) => {
    switch (iconName) {
      case 'ShieldCheck':
        return <ShieldCheck className="w-8 h-8 text-[#D9A441]" />;
      case 'Zap':
        return <Zap className="w-8 h-8 text-[#D9A441]" />;
      case 'Sprout':
        return <Sprout className="w-8 h-8 text-[#D9A441]" />;
      case 'Trees':
        return <Trees className="w-8 h-8 text-[#D9A441]" />;
      default:
        return <ShieldCheck className="w-8 h-8 text-[#D9A441]" />;
    }
  };

  return (
    <div id="what-we-do-page" className="pt-24 pb-20 bg-[#F9FBF9]">
      
      {/* Header Banner */}
      <section className="bg-[#1B4332] text-white py-16 sm:py-20 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1800&q=80"
            alt="Broad aerial panorama of Nepali valleys and forests"
            className="w-full h-full object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B2219] via-[#1B4332]/90 to-[#133125]/90" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 bg-[#133125] border border-[#D9A441]/40 px-3.5 py-1 rounded-full text-xs font-semibold text-[#D9A441] mb-4">
            <span>Areas of Service & Implementation</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white mb-6">
            What We Do
          </h1>
          <p className="text-lg sm:text-xl text-gray-200 font-light max-w-3xl leading-relaxed">
            High-integrity project development across decarbonization, clean & waste-to-energy, regenerative agriculture, and community reforestation.
          </p>

          {/* Quick Jump Subnav */}
          <div className="flex flex-wrap gap-2 sm:gap-3 mt-8 pt-6 border-t border-[#74A57F]/30">
            {SERVICE_AREAS.map((service, idx) => (
              <a
                key={service.id}
                href={`#${service.id}`}
                className="text-xs sm:text-sm font-semibold bg-white/10 hover:bg-[#D9A441] hover:text-[#0B2219] text-gray-200 px-3.5 py-2 rounded-lg transition-all"
              >
                {idx + 1}. {service.title}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 4 Dedicated Deep-Dive Service Sections */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-24">
        {SERVICE_AREAS.map((service, index) => {
          const isEven = index % 2 === 1;
          return (
            <section
              key={service.id}
              id={service.id}
              className="scroll-mt-28 bg-white rounded-3xl border border-gray-200 shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 p-6 sm:p-10 lg:p-12 items-center">
                
                {/* Visual Image Column */}
                <div className={`lg:col-span-6 ${isEven ? 'lg:order-2' : 'lg:order-1'}`}>
                  <div className="relative rounded-2xl overflow-hidden shadow-lg border-2 border-gray-100 group">
                    <img
                      src={service.image}
                      alt={service.imageAlt}
                      className="w-full h-[360px] sm:h-[420px] object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B2219]/80 via-transparent to-transparent opacity-80" />

                    <div className="absolute bottom-4 left-4 right-4 p-4 bg-[#1B4332]/90 backdrop-blur-md rounded-xl text-white border border-[#74A57F]/30">
                      <span className="text-[11px] font-sans font-bold uppercase tracking-wider text-[#D9A441] block mb-1">
                        Aligned Carbon Standards
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {service.methodologies.map((method, mIdx) => (
                          <span
                            key={mIdx}
                            className="bg-white/10 text-gray-200 text-xs px-2.5 py-0.5 rounded-md font-mono"
                          >
                            {method}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Content Column */}
                <div className={`lg:col-span-6 space-y-6 ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
                  
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-[#1B4332] flex items-center justify-center shadow-md shrink-0">
                      {getServiceIcon(service.iconName)}
                    </div>
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-[#D9A441] bg-[#1B4332] px-2.5 py-0.5 rounded">
                        Area 0{index + 1}
                      </span>
                      <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-[#1B4332] mt-1">
                        {service.title}
                      </h2>
                    </div>
                  </div>

                  {/* Core Narrative Paragraph (Full prompt-faithful text) */}
                  <p className="text-base sm:text-lg text-gray-700 leading-relaxed font-normal">
                    {service.fullDesc}
                  </p>

                  {/* Key Implementation Aspects */}
                  <div className="space-y-3 pt-2">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-[#1B4332]">
                      Key Implementation Activities
                    </h3>
                    <ul className="grid grid-cols-1 gap-2.5 text-sm text-gray-700">
                      {service.keyAspects.map((aspect, aIdx) => (
                        <li key={aIdx} className="flex items-start gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-[#74A57F] shrink-0 mt-1" />
                          <span>{aspect}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Community & Ecosystem Co-Benefits */}
                  <div className="p-4 bg-[#F9FBF9] rounded-xl border border-gray-200 space-y-2">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-[#1B4332] flex items-center gap-1.5">
                      <HeartHandshake className="w-4 h-4 text-[#D9A441]" />
                      <span>Co-Benefits & Local Impact</span>
                    </h4>
                    <ul className="space-y-1.5 text-xs text-gray-600">
                      {service.coBenefits.map((benefit, bIdx) => (
                        <li key={bIdx} className="flex items-start gap-2">
                          <span className="text-[#D9A441] font-bold">•</span>
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* UN SDG Alignment Badges */}
                  <div className="pt-2 flex items-center gap-2 flex-wrap">
                    <span className="text-xs font-bold text-gray-500 uppercase mr-1">
                      Target SDGs:
                    </span>
                    {service.sdgs.map((sdg) => (
                      <span
                        key={sdg.number}
                        className="inline-flex items-center gap-1 bg-[#1B4332]/5 text-[#1B4332] border border-[#1B4332]/20 px-2.5 py-1 rounded-md text-xs font-semibold"
                      >
                        <span className="w-4 h-4 rounded-full bg-[#1B4332] text-white text-[10px] flex items-center justify-center">
                          {sdg.number}
                        </span>
                        <span>{sdg.label}</span>
                      </span>
                    ))}
                  </div>

                  {/* Contact CTA */}
                  <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                    <button
                      onClick={() => onNavigate('contact')}
                      className="inline-flex items-center gap-2 bg-[#1B4332] hover:bg-[#0B2219] text-white px-5 py-2.5 rounded-lg text-sm font-semibold transition-all shadow-sm"
                    >
                      <span>Inquire about this service area</span>
                      <ArrowUpRight className="w-4 h-4 text-[#D9A441]" />
                    </button>
                  </div>

                </div>

              </div>
            </section>
          );
        })}
      </div>

    </div>
  );
};
