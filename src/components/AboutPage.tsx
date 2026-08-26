import React, { useEffect } from 'react';
import { PageId } from '../types';
import { FOUNDER_DATA } from '../data/siteData';
import { 
  Quote, 
  Target, 
  Handshake, 
  Award, 
  Briefcase, 
  MapPin, 
  ArrowRight, 
  CheckCircle2, 
  Sparkles, 
  Users, 
  TrendingUp, 
  Building2 
} from 'lucide-react';

interface AboutPageProps {
  onNavigate: (page: PageId, anchor?: string) => void;
  targetAnchor?: string;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate, targetAnchor }) => {
  const scrollToAnchor = (anchorId: string) => {
    const element = document.getElementById(anchorId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  useEffect(() => {
    if (targetAnchor) {
      // Small timeout to guarantee DOM rendered
      const timeout = setTimeout(() => {
        scrollToAnchor(targetAnchor);
      }, 100);
      return () => clearTimeout(timeout);
    }
  }, [targetAnchor]);

  return (
    <div id="about-page-container" className="pt-24 pb-20 bg-[#F9FBF9]">
      
      {/* Hero / Page Header */}
      <section className="bg-[#1B4332] text-white py-16 sm:py-20 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1800&q=80"
            alt="Nepal Himalayan foothills and green ridges"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B2219] via-[#1B4332]/90 to-[#133125]/90" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 bg-[#133125] border border-[#D9A441]/40 px-3.5 py-1 rounded-full text-xs font-semibold text-[#D9A441] mb-4">
            <span>Established 2025 · Kathmandu, Nepal</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white mb-6">
            About Nepal Carbon Futures
          </h1>
          <p className="text-lg sm:text-xl text-gray-200 font-light max-w-3xl leading-relaxed">
            Working at the intersection of climate finance, community development, and environmental science to accelerate Nepal’s low-carbon transition.
          </p>

          {/* In-page Anchor Navigation Bar */}
          <div className="flex flex-wrap gap-2 sm:gap-4 mt-8 pt-6 border-t border-[#74A57F]/30">
            <button
              onClick={() => scrollToAnchor('geographic')}
              className="text-xs sm:text-sm font-semibold bg-white/10 hover:bg-[#D9A441] hover:text-[#0B2219] text-gray-200 px-4 py-2 rounded-lg transition-all cursor-pointer"
            >
              1. Geographic
            </button>
            <button
              onClick={() => scrollToAnchor('mission-and-goals')}
              className="text-xs sm:text-sm font-semibold bg-white/10 hover:bg-[#D9A441] hover:text-[#0B2219] text-gray-200 px-4 py-2 rounded-lg transition-all cursor-pointer"
            >
              2. Mission & Goals
            </button>
            <button
              onClick={() => scrollToAnchor('our-team')}
              className="text-xs sm:text-sm font-semibold bg-white/10 hover:bg-[#D9A441] hover:text-[#0B2219] text-gray-200 px-4 py-2 rounded-lg transition-all cursor-pointer"
            >
              3. Leadership
            </button>
          </div>
        </div>
      </section>

      {/* Geographic Section */}
      <section id="geographic" className="py-16 sm:py-24 border-b border-[#EAE6DF] scroll-mt-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1B4332] mb-8">
            Geographic
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Geographic Breadth Content */}
            <div className="lg:col-span-7 space-y-6">
              <div className="p-7 bg-white rounded-2xl border border-gray-200 shadow-md">
                <div className="flex items-center gap-2.5 mb-5 pb-3 border-b border-gray-100">
                  <div className="w-10 h-10 rounded-xl bg-[#1B4332] text-[#D9A441] flex items-center justify-center">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-serif text-xl font-bold text-[#1B4332]">
                      Geographic Footprint & Biomes
                    </h3>
                    <p className="text-xs text-gray-500">From Terai lowlands to Himalayan mid-hills</p>
                  </div>
                </div>

                <div className="space-y-5 text-sm text-gray-700">
                  <div className="bg-[#F9FBF9] p-4 rounded-xl border border-gray-100">
                    <strong className="text-[#1B4332] font-serif text-base block mb-1">
                      Terai Lowlands
                    </strong>
                    <p className="text-gray-600 leading-relaxed">
                      Large-scale agricultural residue biochar, household bio-digester networks, and tropical hardwood corridor restoration.
                    </p>
                  </div>
                  
                  <div className="bg-[#F9FBF9] p-4 rounded-xl border border-gray-100">
                    <strong className="text-[#1B4332] font-serif text-base block mb-1">
                      Himalayan Mid-Hills
                    </strong>
                    <p className="text-gray-600 leading-relaxed">
                      Terraced regenerative soil management, community forest user group (CFUG) carbon covenants, and watershed protection.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Visual Sidebar */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden shadow-xl border border-gray-200 group">
                <div className="relative h-80 overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1000&q=85"
                    alt="High altitude forest valley in Nepal"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B2219]/80 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <span className="text-xs font-bold text-[#D9A441] uppercase tracking-wider block mb-1">
                      Authentic Ecosystems
                    </span>
                    <p className="text-xs text-gray-200">
                      Grounded in local tenure, community forestry laws, and Nepal's national NDC framework.
                    </p>
                  </div>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* Mission & Goals Section */}
      <section id="mission-and-goals" className="py-20 bg-white border-b border-[#EAE6DF] scroll-mt-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1B4332] mb-10">
            Mission & Goals
          </h2>

          {/* Mission Pull-Quote Style Band with Transparent Scenic Himalayan Background */}
          <div className="relative rounded-3xl p-8 sm:p-14 shadow-2xl border border-[#74A57F]/30 mb-14 overflow-hidden text-white bg-[#0B2219]">
            {/* Background Image of Himalayan Mountains / Forest with transparent overlay */}
            <div className="absolute inset-0 z-0">
              <img
                src="https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=2000&q=90"
                alt="Nepal Himalayan mountain ridges and evergreen forest"
                className="w-full h-full object-cover object-center opacity-85 scale-100"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B2219]/85 via-[#133125]/40 to-[#0B2219]/50" />
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-[#0B2219]/20 to-[#0B2219]/60" />
            </div>

            <div className="absolute top-6 right-8 opacity-15 text-[#D9A441] z-0">
              <Quote className="w-32 h-32" />
            </div>
            
            <div className="relative z-10">
              <span className="text-xs uppercase tracking-widest text-[#D9A441] font-bold block mb-4">
                Our Core Mission
              </span>
              <blockquote className="font-serif text-2xl sm:text-3xl md:text-4xl font-normal leading-snug text-white mb-6 drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
                “To accelerate Nepal’s transition toward a low-carbon, climate-resilient future by developing high-integrity carbon projects that deliver measurable environmental, social, and economic benefits to communities and partners.”
              </blockquote>
              <div className="flex items-center gap-3 text-sm text-[#FAF0D7] font-sans">
                <span className="w-8 h-0.5 bg-[#D9A441]" />
                <span>Nepal Carbon Futures Pvt. Ltd. · Kathmandu</span>
              </div>
            </div>
          </div>

          {/* 3 Goal Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Goal 1 */}
            <div className="bg-[#F9FBF9] p-7 rounded-2xl border border-gray-200 shadow-sm flex flex-col justify-between hover:border-[#1B4332] transition-colors">
              <div>
                <div className="w-12 h-12 rounded-xl bg-[#1B4332] text-[#D9A441] flex items-center justify-center mb-5 shadow-sm">
                  <TrendingUp className="w-6 h-6" />
                </div>
                <span className="text-xs font-bold uppercase tracking-wider text-gray-500 block mb-1">
                  Goal 01
                </span>
                <h3 className="font-serif text-2xl font-bold text-[#1B4332] mb-3">
                  Mobilizing Climate Finance
                </h3>
                <p className="text-sm text-gray-700 leading-relaxed">
                  We work to bring funding from international climate funds, local investors, and other financial partners to help pay for carbon projects that take real time and money to build.
                </p>
              </div>
              <div className="pt-5 mt-5 border-t border-gray-200 text-xs text-[#1B4332] font-semibold flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#74A57F]" />
                <span>Article 6 & Voluntary Markets</span>
              </div>
            </div>

            {/* Goal 2 */}
            <div className="bg-[#F9FBF9] p-7 rounded-2xl border border-gray-200 shadow-sm flex flex-col justify-between hover:border-[#1B4332] transition-colors">
              <div>
                <div className="w-12 h-12 rounded-xl bg-[#1B4332] text-[#D9A441] flex items-center justify-center mb-5 shadow-sm">
                  <Handshake className="w-6 h-6" />
                </div>
                <span className="text-xs font-bold uppercase tracking-wider text-gray-500 block mb-1">
                  Goal 02
                </span>
                <h3 className="font-serif text-2xl font-bold text-[#1B4332] mb-3">
                  Public-Private Partnerships
                </h3>
                <p className="text-sm text-gray-700 leading-relaxed">
                  We partner with government agencies, private companies, communities (including Community Forest User Groups), national and international NGOs, and financial and microfinance institutions. Working together under a public-private partnership model, we aim to make development work sustainable and genuinely useful for the communities involved.
                </p>
              </div>
              <div className="pt-5 mt-5 border-t border-gray-200 text-xs text-[#1B4332] font-semibold flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#74A57F]" />
                <span>Multi-Stakeholder Alignment</span>
              </div>
            </div>

            {/* Goal 3 */}
            <div className="bg-[#F9FBF9] p-7 rounded-2xl border border-gray-200 shadow-sm flex flex-col justify-between hover:border-[#1B4332] transition-colors">
              <div>
                <div className="w-12 h-12 rounded-xl bg-[#1B4332] text-[#D9A441] flex items-center justify-center mb-5 shadow-sm">
                  <Target className="w-6 h-6" />
                </div>
                <span className="text-xs font-bold uppercase tracking-wider text-gray-500 block mb-1">
                  Goal 03
                </span>
                <h3 className="font-serif text-2xl font-bold text-[#1B4332] mb-3">
                  Developing & Registering Carbon Projects
                </h3>
                <p className="text-sm text-gray-700 leading-relaxed">
                  We develop and register several new carbon projects across Nepal. Each one is built to stand on its own financially, through the development and management of high-integrity, verified carbon projects that enhance market competitiveness and sustainable benefits.
                </p>
              </div>
              <div className="pt-5 mt-5 border-t border-gray-200 text-xs text-[#1B4332] font-semibold flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#74A57F]" />
                <span>Standardized Registry Issuance</span>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* Leadership Section */}
      <section id="our-team" className="py-20 bg-[#F9FBF9] scroll-mt-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1B4332] mb-4">
            Our Leadership & Experience
          </h2>
          <p className="text-gray-600 text-base sm:text-lg max-w-3xl mb-12">
            Built on over 15 years of technical leadership in renewable energy scale-up, rural biomass programs, standard development, and climate finance mobilization across Nepal.
          </p>

          {/* Leadership Profile Card */}
          <div className="bg-white rounded-3xl border border-gray-200 shadow-xl overflow-hidden mb-12">
            <div className="p-8 sm:p-12">
              
              {/* Header Info */}
              <div className="flex flex-col md:flex-row items-start gap-8">
                {/* Leader Photo */}
                <div className="relative shrink-0 mx-auto md:mx-0">
                  <div className="w-40 h-48 sm:w-48 sm:h-56 rounded-2xl overflow-hidden border-4 border-[#D9A441] shadow-xl bg-[#1B4332] flex items-center justify-center">
                    <img
                      src={FOUNDER_DATA.image || '/bikash-adhikari.png'}
                      alt={FOUNDER_DATA.name}
                      className="w-full h-full object-cover object-top"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="absolute -bottom-3 -right-3 bg-[#1B4332] text-[#D9A441] px-3.5 py-1 rounded-lg text-xs font-bold border-2 border-white shadow-md">
                    Leadership
                  </div>
                </div>

                {/* Name, Title & Bio */}
                <div className="space-y-4 flex-1 text-center md:text-left">
                  <div>
                    <h3 className="font-serif text-3xl sm:text-4xl font-bold text-[#1B4332]">
                      {FOUNDER_DATA.name}
                    </h3>
                    <p className="text-base font-semibold text-[#D9A441] tracking-wide mt-1">
                      {FOUNDER_DATA.title}
                    </p>
                    <p className="text-xs sm:text-sm font-medium text-gray-500 mt-1 flex items-center justify-center md:justify-start gap-2">
                      <Briefcase className="w-4 h-4 text-[#74A57F]" />
                      <span>{FOUNDER_DATA.experience}</span>
                    </p>
                  </div>

                  <p className="text-base text-gray-700 leading-relaxed">
                    {FOUNDER_DATA.bio}
                  </p>

                  {/* Core Competencies Badges (if any) */}
                  {FOUNDER_DATA.expertise && FOUNDER_DATA.expertise.length > 0 && (
                    <div className="pt-2 flex flex-wrap gap-2 justify-center md:justify-start">
                      {FOUNDER_DATA.expertise.map((exp, idx) => (
                        <span
                          key={idx}
                          className="bg-[#1B4332]/5 text-[#1B4332] text-xs font-medium px-3 py-1 rounded-full border border-[#1B4332]/15"
                        >
                          {exp}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>

            </div>
          </div>

          {/* Growing Team & Advisory Board */}
          <div className="bg-gradient-to-r from-[#1B4332]/10 via-[#74A57F]/10 to-[#1B4332]/10 rounded-2xl p-8 border border-[#74A57F]/30 text-center">
            <div className="w-12 h-12 rounded-full bg-[#1B4332] text-[#D9A441] flex items-center justify-center mx-auto mb-4">
              <Users className="w-6 h-6" />
            </div>
            <h4 className="font-serif text-2xl font-bold text-[#1B4332] mb-2">
              Expanding Our Technical & Advisory Team
            </h4>
            <p className="text-sm sm:text-base text-gray-600 max-w-2xl mx-auto mb-6">
              As Nepal Carbon Futures originates new project pipelines, we are actively onboarding
            </p>
            <button
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center gap-2 bg-[#1B4332] hover:bg-[#0B2219] text-white px-6 py-2.5 rounded-lg text-sm font-semibold transition-colors"
            >
              <span>Join our advisory network or collaborate</span>
              <ArrowRight className="w-4 h-4 text-[#D9A441]" />
            </button>
          </div>

        </div>
      </section>

    </div>
  );
};
