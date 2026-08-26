import React from 'react';
import { PageId } from '../types';
import { ArrowUpRight, Mail, Handshake, Globe2 } from 'lucide-react';

interface HomeClosingCTAProps {
  onNavigate: (page: PageId) => void;
}

export const HomeClosingCTA: React.FC<HomeClosingCTAProps> = ({ onNavigate }) => {
  return (
    <section id="home-closing-cta" className="py-24 bg-[#0B2219] text-white relative overflow-hidden">
      {/* Background Image of Terai Lowland Landscape with Transparent Gradient Layer */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=2400&q=90"
          alt="Lush Terai lowland forest landscape and natural corridors of Nepal"
          className="w-full h-full object-cover object-center opacity-80 scale-100"
        />
        {/* Transparent gradient layer matching hero transparency */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B2219]/85 via-[#133125]/40 to-[#0B2219]/50" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-[#0B2219]/20 to-[#0B2219]/70" />
      </div>
      
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        
        <div className="inline-flex items-center gap-2 bg-[#1B4332]/80 backdrop-blur-md border border-[#D9A441]/50 px-4 py-1.5 rounded-full text-xs font-semibold text-[#FAF0D7] shadow-lg mb-6">
          <Handshake className="w-3.5 h-3.5 text-[#D9A441]" />
          <span>Partnership Invitation</span>
        </div>

        <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-white mb-6 leading-tight drop-shadow-[0_4px_16px_rgba(0,0,0,0.8)]">
          Let’s Build Nepal’s Climate Future — Together
        </h2>

        <p className="text-gray-100 text-base sm:text-xl leading-relaxed max-w-2xl mx-auto mb-10 font-normal drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
          Whether you are a sovereign entity, a municipal authority, an institutional funder, or an implementing partner, we welcome collaborations that turn climate ambition into verifiable, permanent impact.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            id="closing-cta-contact-btn"
            onClick={() => onNavigate('contact')}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#D9A441] hover:bg-[#C59030] text-[#0B2219] px-8 py-4 rounded-xl font-bold text-base shadow-xl hover:shadow-2xl transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0"
          >
            <span>Initiate a Conversation</span>
            <ArrowUpRight className="w-5 h-5" />
          </button>

          <a
            href="mailto:info@nepalcarbonfutures.com"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#133125]/90 hover:bg-[#2D6A4F] text-white border border-[#74A57F]/50 px-6 py-4 rounded-xl font-semibold text-base backdrop-blur-sm transition-colors shadow-lg"
          >
            <Mail className="w-4 h-4 text-[#D9A441]" />
            <span>info@nepalcarbonfutures.com</span>
          </a>
        </div>

        <div className="mt-12 pt-8 border-t border-[#74A57F]/30 flex flex-wrap items-center justify-center gap-6 text-xs text-gray-200">
          <span className="flex items-center gap-1.5">
            <Globe2 className="w-4 h-4 text-[#D9A441]" />
            Kathmandu, Nepal
          </span>
          <span>•</span>
          <span>Public-Private Partnerships</span>
          <span>•</span>
          <span>Verifiable Climate Impact</span>
        </div>

      </div>
    </section>
  );
};
