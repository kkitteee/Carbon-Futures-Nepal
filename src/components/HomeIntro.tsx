import React from 'react';
import { PageId } from '../types';
import { ArrowRight } from 'lucide-react';

interface HomeIntroProps {
  onNavigate: (page: PageId, anchor?: string) => void;
}

export const HomeIntro: React.FC<HomeIntroProps> = ({ onNavigate }) => {
  return (
    <section id="home-intro" className="py-20 bg-[#F9FBF9] border-b border-[#EAE6DF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Authentic Nepal Landscape & Community setting */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white">
              <img
                src="https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=1000&q=80"
                alt="Lush agricultural terraces and green hills of Nepal"
                className="w-full h-[400px] sm:h-[460px] object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B2219]/80 via-transparent to-transparent" />
              
              <div className="absolute bottom-4 left-4 right-4 p-4 bg-[#1B4332]/90 backdrop-blur-md rounded-xl text-white border border-[#74A57F]/30">
                <p className="text-xs uppercase tracking-wider text-[#D9A441] font-semibold mb-1">
                  Terai Lowlands to Himalayan Mid-Hills
                </p>
                <p className="text-sm font-light text-gray-200">
                  Scalable, high-integrity nature-based solutions across Nepal's diverse landscape
                </p>
              </div>
            </div>

            {/* Inset Secondary Field Photo */}
            <div className="hidden sm:block absolute -bottom-8 -right-6 w-44 h-44 rounded-2xl overflow-hidden shadow-2xl border-4 border-white z-20">
              <img
                src="https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=500&q=80"
                alt="Community forestry in Nepal"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B2219]/40 via-transparent to-transparent" />
            </div>

            {/* Accent Floating Badge */}
            <div className="hidden sm:flex absolute -top-5 -left-5 bg-[#D9A441] text-[#0B2219] p-4 rounded-xl shadow-xl font-serif text-center flex-col items-center justify-center border-2 border-white z-20">
              <span className="text-2xl font-bold leading-none">2025</span>
              <span className="text-[10px] font-sans font-bold uppercase tracking-wider mt-1">
                Founded
              </span>
            </div>
          </div>

          {/* Right Column: Introduction Copy & Core Mission */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1B4332] bg-[#74A57F]/20 px-3 py-1 rounded-md">
              <span>About Nepal Carbon Futures</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1B4332] leading-tight">
              Bridging Climate Finance, Environmental Science, and Community Development
            </h2>

            <p className="text-base sm:text-lg text-gray-700 leading-relaxed font-normal">
              <strong className="text-[#1B4332] font-semibold">Nepal Carbon Futures Pvt. Ltd.</strong> is a climate solutions firm dedicated to transitioning towards a low-carbon and climate-resilient Nepal.
            </p>

            <p className="text-base sm:text-lg text-gray-700 leading-relaxed font-normal">
              Nepal has high and untapped potential in terms of nature-Based Solutions given its geography. The operating model needs to be based on trusted relationships with governments, communities, and financial institutions, and not as an afterthought, to realize that potential.
            </p>

            {/* Click-through Action to About Page */}
            <div className="pt-4">
              <button
                id="intro-read-more-btn"
                onClick={() => onNavigate('about')}
                className="inline-flex items-center gap-2 text-[#1B4332] hover:text-[#0B2219] font-bold text-base group"
              >
                <span>Read our full story and mission</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform text-[#D9A441]" />
              </button>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
