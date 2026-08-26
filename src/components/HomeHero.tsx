import React from 'react';
import { PageId } from '../types';
import { COMPANY_INFO } from '../data/siteData';
import { ArrowUpRight, ArrowRight, Shield, Trees, Sparkles } from 'lucide-react';

interface HomeHeroProps {
  onNavigate: (page: PageId) => void;
}

export const HomeHero: React.FC<HomeHeroProps> = ({ onNavigate }) => {
  return (
    <section 
      id="home-hero"
      className="relative min-h-[90vh] flex items-center justify-center bg-[#0B2219] overflow-hidden pt-24 pb-20"
    >
      {/* Background Image with Nepal Mountain Peaks and Transparent Layer */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=2400&q=90"
          alt="Majestic snow-capped mountain peaks and Himalayan ranges of Nepal"
          className="w-full h-full object-cover object-center opacity-80 scale-100 transition-transform duration-1000 ease-out"
        />
        {/* Transparent gradient layer so mountain ranges are clearly visible */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B2219]/85 via-[#133125]/40 to-[#0B2219]/50" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-[#0B2219]/20 to-[#0B2219]/70" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        
        {/* Small Label Pill */}
        <div className="inline-flex items-center gap-2 bg-[#1B4332]/80 backdrop-blur-md border border-[#D9A441]/50 px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium text-[#FAF0D7] shadow-lg mb-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
          <span className="w-2 h-2 rounded-full bg-[#D9A441] animate-pulse" />
          <span>Established 2025 · Kathmandu, Nepal</span>
        </div>

        {/* Headline */}
        <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight text-white leading-[1.1] mb-6 drop-shadow-[0_4px_16px_rgba(0,0,0,0.8)]">
          Nepal Carbon Futures
        </h1>

        {/* Subhead */}
        <p className="font-sans text-lg sm:text-xl md:text-2xl text-gray-100 font-normal leading-relaxed max-w-3xl mx-auto mb-10 text-balance drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
          High-integrity carbon projects for a low-carbon, climate-resilient Nepal
        </p>

        {/* CTA Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 mb-16">
          <button
            id="hero-primary-cta"
            onClick={() => onNavigate('contact')}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#D9A441] hover:bg-[#C59030] text-[#0B2219] px-8 py-4 rounded-xl font-bold text-base shadow-xl hover:shadow-2xl transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0"
          >
            <span>Partner With Us</span>
            <ArrowUpRight className="w-5 h-5" />
          </button>

          <button
            id="hero-secondary-cta"
            onClick={() => onNavigate('what-we-do')}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 text-white hover:text-[#D9A441] bg-white/5 hover:bg-white/10 border border-white/20 hover:border-[#D9A441]/50 px-8 py-4 rounded-xl font-semibold text-base backdrop-blur-sm transition-all duration-200"
          >
            <span>See What We Do</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>

        {/* Value Prop Micro-Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 pt-4 border-t border-[#74A57F]/20 text-left">
          <div className="bg-[#1B4332]/60 backdrop-blur-sm p-3.5 sm:p-4 rounded-xl border border-[#74A57F]/20">
            <span className="text-xs uppercase tracking-wider text-[#D9A441] font-semibold block mb-1">
              Public-Private
            </span>
            <p className="text-sm font-medium text-gray-200">
              PPP Operating Framework
            </p>
          </div>

          <div className="bg-[#1B4332]/60 backdrop-blur-sm p-3.5 sm:p-4 rounded-xl border border-[#74A57F]/20">
            <span className="text-xs uppercase tracking-wider text-[#D9A441] font-semibold block mb-1">
              Communities
            </span>
            <p className="text-sm font-medium text-gray-200">
              Direct Benefit Distribution
            </p>
          </div>

          <div className="bg-[#1B4332]/60 backdrop-blur-sm p-3.5 sm:p-4 rounded-xl border border-[#74A57F]/20">
            <span className="text-xs uppercase tracking-wider text-[#D9A441] font-semibold block mb-1">
              Impact
            </span>
            <p className="text-sm font-medium text-gray-200">
              Terai to Himalayan Mid-Hills
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};
