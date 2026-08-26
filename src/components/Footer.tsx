import React from 'react';
import { PageId } from '../types';
import { COMPANY_INFO, SERVICE_AREAS } from '../data/siteData';
import { 
  ArrowUpRight, 
  MapPin, 
  Mail, 
  Phone, 
  ShieldCheck, 
  Trees, 
  Globe2, 
  CheckCircle2 
} from 'lucide-react';

interface FooterProps {
  onNavigate: (page: PageId, anchor?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNav = (page: PageId, anchor?: string) => {
    onNavigate(page, anchor);
    scrollToTop();
  };

  return (
    <footer id="main-footer" className="bg-[#0B2219] text-white border-t border-[#1B4332] pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 pb-12 border-b border-[#1B4332]">
          
          {/* Col 1 & 2: Brand & Ethos */}
          <div className="lg:col-span-2 space-y-4">
            <div className="inline-block bg-white p-3.5 sm:p-4 rounded-2xl border-2 border-[#D9A441]/50 shadow-lg">
              <img
                src="/logo.png"
                alt="Nepal Carbon Futures Logo"
                className="h-16 sm:h-20 w-auto max-w-[280px] sm:max-w-[340px] object-contain"
                loading="lazy"
              />
            </div>

            <p className="text-gray-300 text-sm leading-relaxed max-w-md pt-2">
              Accelerating Nepal's transition toward a low-carbon, climate-resilient future through high-integrity carbon projects, clean energy access, regenerative agriculture, and community-led reforestation.
            </p>

            <div className="pt-2 flex flex-wrap gap-2 text-xs text-gray-300">
              <span className="inline-flex items-center gap-1.5 bg-[#1B4332]/70 px-3 py-1 rounded-full border border-[#74A57F]/30">
                <ShieldCheck className="w-3.5 h-3.5 text-[#D9A441]" />
                Article 6 Aligned
              </span>
              <span className="inline-flex items-center gap-1.5 bg-[#1B4332]/70 px-3 py-1 rounded-full border border-[#74A57F]/30">
                <Trees className="w-3.5 h-3.5 text-[#74A57F]" />
                High-Integrity Registries
              </span>
              <span className="inline-flex items-center gap-1.5 bg-[#1B4332]/70 px-3 py-1 rounded-full border border-[#74A57F]/30">
                <Globe2 className="w-3.5 h-3.5 text-[#D9A441]" />
                Public-Private Partnerships
              </span>
            </div>
          </div>

          {/* Col 3: Navigation Links */}
          <div className="space-y-4">
            <h4 className="font-serif text-lg font-bold text-[#D9A441] border-b border-[#1B4332] pb-1">
              Explore Site
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button 
                  onClick={() => handleNav('home')} 
                  className="text-gray-300 hover:text-[#D9A441] transition-colors"
                >
                  Home
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNav('about', 'our-story')} 
                  className="text-gray-300 hover:text-[#D9A441] transition-colors"
                >
                  About Us (Story & Vision)
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNav('about', 'our-team')} 
                  className="text-gray-300 hover:text-[#D9A441] transition-colors"
                >
                  Leadership & Team
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNav('how-we-work')} 
                  className="text-gray-300 hover:text-[#D9A441] transition-colors"
                >
                  How We Work (Process)
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNav('insights')} 
                  className="text-gray-300 hover:text-[#D9A441] transition-colors"
                >
                  Insights & Research
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Areas of Service */}
          <div className="space-y-4">
            <h4 className="font-serif text-lg font-bold text-[#D9A441] border-b border-[#1B4332] pb-1">
              What We Do
            </h4>
            <ul className="space-y-2.5 text-sm">
              {SERVICE_AREAS.map((service) => (
                <li key={service.id}>
                  <button
                    onClick={() => handleNav('what-we-do', service.id)}
                    className="text-left text-gray-300 hover:text-[#D9A441] transition-colors leading-tight block"
                  >
                    {service.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 5: Kathmandu Headquarters & Direct Contact */}
          <div className="space-y-4">
            <h4 className="font-serif text-lg font-bold text-[#D9A441] border-b border-[#1B4332] pb-1">
              Kathmandu Office
            </h4>
            <div className="space-y-3 text-sm text-gray-300">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#D9A441] shrink-0 mt-1" />
                <span>Buddhanagar, Kathmandu, Bagmati Province, Nepal</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#D9A441] shrink-0" />
                <a href="mailto:info@nepalcarbonfutures.com" className="hover:text-white transition-colors">
                  info@nepalcarbonfutures.com
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#D9A441] shrink-0" />
                <a href="tel:+97714782910" className="hover:text-white transition-colors">
                  +977 1 4782910
                </a>
              </div>
              <div className="pt-2">
                <button
                  id="footer-contact-cta"
                  onClick={() => handleNav('contact')}
                  className="w-full bg-[#1B4332] hover:bg-[#2D6A4F] text-[#FAF0D7] border border-[#74A57F]/40 py-2 px-3 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
                >
                  <span>Inquire for Partnerships</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom copyright & attribution bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-400 gap-4">
          <p>
            © {new Date().getFullYear()} Nepal Carbon Futures Pvt. Ltd. All rights reserved. Registered in Kathmandu, Nepal.
          </p>
          <div className="flex items-center gap-6">
            <span className="text-gray-400">High-Integrity Climate Solutions</span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#D9A441]" />
            <span className="text-gray-400">Public-Private Partnerships</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
