import React from 'react';
import { PageId } from '../types';
import { FOUNDER_DATA } from '../data/siteData';
import { ArrowRight, Award, Briefcase, ChevronRight } from 'lucide-react';

interface HomeTeamTeaserProps {
  onNavigate: (page: PageId, anchor?: string) => void;
}

export const HomeTeamTeaser: React.FC<HomeTeamTeaserProps> = ({ onNavigate }) => {
  return (
    <section id="home-team-teaser" className="py-20 bg-[#F9FBF9] border-b border-[#EAE6DF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1B4332] bg-[#74A57F]/20 px-3 py-1 rounded-md mb-3">
            <span>Leadership</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1B4332]">
            Grounded in 15+ Years of Sector Experience
          </h2>
          <p className="text-gray-600 text-base sm:text-lg mt-2">
            Led by dedicated climate practitioners with extensive track records across renewable energy, bio-digestion, and policy implementation in Nepal.
          </p>
        </div>

        {/* Single Founder Card */}
        <div className="max-w-3xl mx-auto bg-white rounded-2xl border border-gray-200 shadow-md overflow-hidden hover:shadow-xl transition-all duration-300">
          <div className="p-6 sm:p-8 flex flex-col sm:flex-row items-center sm:items-start gap-6 sm:gap-8">
            
            {/* Founder Avatar / Photo */}
            <div className="relative shrink-0">
              <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-2xl overflow-hidden border-2 border-[#D9A441] shadow-md bg-[#1B4332] flex items-center justify-center">
                <img
                  src={FOUNDER_DATA.image || '/bikash-adhikari.png'}
                  alt={FOUNDER_DATA.name}
                  className="w-full h-full object-cover object-top"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-2 -right-2 bg-[#1B4332] text-[#D9A441] p-1.5 rounded-lg border border-white shadow-sm">
                <Award className="w-4 h-4" />
              </div>
            </div>

            {/* Founder Bio Summary */}
            <div className="space-y-3 text-center sm:text-left flex-1">
              <div>
                <h3 className="font-serif text-2xl font-bold text-[#1B4332]">
                  {FOUNDER_DATA.name}
                </h3>
                <p className="text-sm font-semibold text-[#D9A441] uppercase tracking-wide">
                  {FOUNDER_DATA.title}
                </p>
              </div>

              <p className="text-xs sm:text-sm font-medium text-gray-500 flex items-center justify-center sm:justify-start gap-1.5">
                <Briefcase className="w-3.5 h-3.5 text-[#74A57F]" />
                <span>{FOUNDER_DATA.experience}</span>
              </p>

              <p className="text-sm text-gray-700 leading-relaxed">
                {FOUNDER_DATA.bio}
              </p>

              {/* Action Link to About Team Section */}
              <div className="pt-2">
                <button
                  id="home-meet-team-btn"
                  onClick={() => onNavigate('about', 'our-team')}
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#1B4332] hover:text-[#D9A441] group transition-colors"
                >
                  <span>View Leadership & Career Timeline</span>
                  <ArrowRight className="w-4 h-4 text-[#D9A441] group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
