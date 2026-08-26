import React from 'react';
import { PageId } from '../types';
import { SERVICE_AREAS } from '../data/siteData';
import { 
  ShieldCheck, 
  Zap, 
  Sprout, 
  Trees, 
  ArrowRight, 
  ArrowUpRight 
} from 'lucide-react';

interface HomeServicesTeaserProps {
  onNavigate: (page: PageId, anchor?: string) => void;
}

export const HomeServicesTeaser: React.FC<HomeServicesTeaserProps> = ({ onNavigate }) => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'ShieldCheck':
        return <ShieldCheck className="w-6 h-6 text-[#D9A441]" />;
      case 'Zap':
        return <Zap className="w-6 h-6 text-[#D9A441]" />;
      case 'Sprout':
        return <Sprout className="w-6 h-6 text-[#D9A441]" />;
      case 'Trees':
        return <Trees className="w-6 h-6 text-[#D9A441]" />;
      default:
        return <ShieldCheck className="w-6 h-6 text-[#D9A441]" />;
    }
  };

  return (
    <section id="home-services-teaser" className="py-20 bg-white border-b border-[#EAE6DF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1B4332] bg-[#74A57F]/20 px-3 py-1 rounded-md mb-3">
              <span>Areas of Service</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1B4332]">
              What We Do
            </h2>
            <p className="text-gray-600 text-base sm:text-lg max-w-2xl mt-2">
              Project development spanning emissions mitigation, clean energy transitions, soil carbon, and biodiversity corridors.
            </p>
          </div>

          <button
            id="view-all-services-btn"
            onClick={() => onNavigate('what-we-do')}
            className="inline-flex items-center gap-2 text-[#1B4332] hover:text-[#0B2219] font-bold text-sm sm:text-base group shrink-0"
          >
            <span>Explore all 4 service areas in detail</span>
            <ArrowRight className="w-4 h-4 text-[#D9A441] group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICE_AREAS.map((service) => (
            <div
              key={service.id}
              id={`service-teaser-card-${service.id}`}
              onClick={() => onNavigate('what-we-do', service.id)}
              className="group bg-[#F9FBF9] hover:bg-[#1B4332] rounded-2xl border border-gray-200 hover:border-[#1B4332] transition-all duration-300 shadow-sm hover:shadow-xl cursor-pointer flex flex-col justify-between overflow-hidden"
            >
              <div>
                {/* Photo Thumbnail */}
                <div className="relative h-44 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.imageAlt}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B2219]/80 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
                  
                  {/* Floating Icon */}
                  <div className="absolute bottom-3 left-3 w-10 h-10 rounded-xl bg-[#1B4332]/90 backdrop-blur-md border border-[#74A57F]/40 flex items-center justify-center shadow-md">
                    {getIcon(service.iconName)}
                  </div>
                </div>

                <div className="p-6">
                  {/* Title */}
                  <h3 className="font-serif text-xl font-bold text-[#1B4332] group-hover:text-white mb-2 transition-colors">
                    {service.title}
                  </h3>

                  {/* One line description */}
                  <p className="text-xs sm:text-sm text-gray-600 group-hover:text-gray-200 leading-relaxed transition-colors line-clamp-3">
                    {service.shortDesc}
                  </p>
                </div>
              </div>

              {/* Action Link */}
              <div className="px-6 py-4 bg-white/50 group-hover:bg-[#133125] border-t border-gray-200/80 group-hover:border-white/10 flex items-center justify-between transition-colors">
                <span className="text-xs font-bold text-[#1B4332] group-hover:text-[#D9A441] transition-colors">
                  Explore Project Area
                </span>
                <ArrowUpRight className="w-4 h-4 text-[#74A57F] group-hover:text-[#D9A441] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
