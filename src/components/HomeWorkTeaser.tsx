import React from 'react';
import { PageId } from '../types';
import { OPERATING_PILLARS } from '../data/siteData';
import { 
  Handshake, 
  GraduationCap, 
  TrendingUp, 
  ShieldCheck, 
  Globe2, 
  Sprout, 
  ArrowRight 
} from 'lucide-react';

interface HomeWorkTeaserProps {
  onNavigate: (page: PageId, anchor?: string) => void;
}

export const HomeWorkTeaser: React.FC<HomeWorkTeaserProps> = ({ onNavigate }) => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'ShieldCheck':
        return <ShieldCheck className="w-5 h-5 text-[#D9A441]" />;
      case 'Globe2':
        return <Globe2 className="w-5 h-5 text-[#D9A441]" />;
      case 'Handshake':
        return <Handshake className="w-5 h-5 text-[#D9A441]" />;
      case 'GraduationCap':
        return <GraduationCap className="w-5 h-5 text-[#D9A441]" />;
      case 'Sprout':
        return <Sprout className="w-5 h-5 text-[#D9A441]" />;
      case 'TrendingUp':
        return <TrendingUp className="w-5 h-5 text-[#D9A441]" />;
      default:
        return <Handshake className="w-5 h-5 text-[#D9A441]" />;
    }
  };

  return (
    <section id="home-work-teaser" className="py-14 bg-[#1B4332] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Strip Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 border-b border-[#74A57F]/30 pb-4">
          <div>
            <span className="text-xs uppercase tracking-wider text-[#D9A441] font-semibold block mb-1">
              Operational Principles
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white">
              How We Work
            </h2>
          </div>
          
          <button
            id="view-operating-framework-btn"
            onClick={() => onNavigate('how-we-work')}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#D9A441] hover:text-[#FAF0D7] transition-colors"
          >
            <span>View Full Operating Framework & Process</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Grid of 6 Principles */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {OPERATING_PILLARS.map((pillar) => (
            <div
              key={pillar.id}
              onClick={() => onNavigate('how-we-work', pillar.id)}
              className="bg-[#133125]/80 hover:bg-[#2D6A4F]/60 border border-[#74A57F]/30 hover:border-[#D9A441]/60 p-4 rounded-xl cursor-pointer transition-all duration-200 flex items-center gap-3.5 group shadow-sm"
            >
              <div className="w-10 h-10 rounded-lg bg-[#0B2219] flex items-center justify-center shrink-0 border border-[#74A57F]/20 group-hover:border-[#D9A441]/40">
                {getIcon(pillar.iconName)}
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="font-serif text-base font-bold text-white group-hover:text-[#D9A441] transition-colors truncate">
                  {pillar.title}
                </h3>
                <p className="text-xs text-gray-300 truncate">
                  {pillar.subtitle}
                </p>
              </div>
              <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-[#D9A441] group-hover:translate-x-0.5 transition-all shrink-0" />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
