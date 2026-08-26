import React, { useState, useEffect } from 'react';
import { PageId } from '../types';
import { COMPANY_INFO } from '../data/siteData';
import { Menu, X, ArrowUpRight, Leaf, Shield, Globe, ChevronRight } from 'lucide-react';

interface NavbarProps {
  currentPage: PageId;
  onNavigate: (page: PageId, anchor?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPage, onNavigate }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems: { id: PageId; label: string }[] = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About Us' },
    { id: 'what-we-do', label: 'What We Do' },
    { id: 'how-we-work', label: 'How We Work' },
    { id: 'insights', label: 'Insights' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleNavClick = (page: PageId) => {
    onNavigate(page);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header
      id="main-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#1B4332]/95 backdrop-blur-md shadow-lg border-b border-[#74A57F]/20 py-2 sm:py-2.5 text-white'
          : 'bg-[#1B4332] border-b border-[#74A57F]/15 py-2.5 sm:py-3.5 text-white'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <button
            id="brand-logo-btn"
            onClick={() => handleNavClick('home')}
            className="flex items-center text-left group focus:outline-none focus:ring-2 focus:ring-[#D9A441] rounded-2xl p-0.5 transition-transform"
            aria-label="Nepal Carbon Futures Home"
          >
            <div className="bg-white hover:bg-white px-3.5 sm:px-4 py-2 rounded-2xl border-2 border-[#D9A441]/60 group-hover:border-[#D9A441] shadow-lg transition-all flex items-center">
              <img
                src="/logo.png"
                alt="Nepal Carbon Futures"
                className="h-14 sm:h-16 md:h-18 lg:h-20 w-auto max-w-[260px] sm:max-w-[320px] lg:max-w-[360px] object-contain"
                loading="eager"
              />
            </div>
          </button>

          {/* Navigation Items (Visible on md and above) */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-1.5 xl:gap-2">
            {navItems.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-link-${item.id}`}
                  onClick={() => handleNavClick(item.id)}
                  className={`relative px-2.5 lg:px-3.5 py-2 text-xs lg:text-sm font-medium transition-all rounded-lg ${
                    isActive
                      ? 'bg-[#133125] text-[#D9A441] font-bold shadow-inner border border-[#D9A441]/40'
                      : 'text-gray-200 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Persistent Action CTA */}
          <div className="hidden sm:flex items-center gap-3">
            <button
              id="partner-with-us-header-btn"
              onClick={() => handleNavClick('contact')}
              className="inline-flex items-center gap-1.5 lg:gap-2 bg-[#D9A441] hover:bg-[#C59030] text-[#0B2219] px-3.5 lg:px-5 py-2 lg:py-2.5 rounded-lg font-bold text-xs lg:text-sm shadow-md hover:shadow-lg transition-all duration-200 focus:ring-2 focus:ring-[#FAF0D7] focus:outline-none active:scale-[0.98]"
            >
              <span>Partner With Us</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden items-center gap-2">
            <button
              id="mobile-partner-btn"
              onClick={() => handleNavClick('contact')}
              className="bg-[#D9A441] text-[#0B2219] px-2.5 py-1.5 rounded-md font-bold text-xs flex items-center gap-1"
            >
              <span>Partner</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
            <button
              id="mobile-menu-toggle-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-gray-200 hover:text-white hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-[#D9A441]"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Top Mobile Quick-Navigation Strip (Ensures all 7 sections are always visible and accessible at the top on small screens) */}
      <div className="md:hidden border-t border-[#74A57F]/20 bg-[#133125]/95 px-2 py-1.5 overflow-x-auto scrollbar-none">
        <div className="flex items-center gap-1.5 min-w-max">
          {navItems.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <button
                key={`sub-${item.id}`}
                onClick={() => handleNavClick(item.id)}
                className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                  isActive
                    ? 'bg-[#D9A441] text-[#0B2219] shadow-sm'
                    : 'text-gray-300 hover:text-white hover:bg-white/10'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Mobile menu dropdown */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-panel"
          className="md:hidden bg-[#133125] border-b border-[#74A57F]/30 px-4 pt-3 pb-6 space-y-1 shadow-2xl animate-in slide-in-from-top duration-200"
        >
          <div className="pt-1 pb-2">
            <p className="text-xs text-gray-400 font-medium px-3 uppercase tracking-wider">
              Navigation
            </p>
          </div>
          {navItems.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                id={`mobile-nav-link-${item.id}`}
                onClick={() => handleNavClick(item.id)}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg text-left text-base font-medium transition-colors ${
                  isActive
                    ? 'bg-[#1B4332] text-[#D9A441] font-semibold border-l-4 border-[#D9A441]'
                    : 'text-gray-200 hover:bg-white/5 hover:text-white'
                }`}
              >
                <span>{item.label}</span>
                <ChevronRight className={`w-4 h-4 ${isActive ? 'text-[#D9A441]' : 'text-gray-500'}`} />
              </button>
            );
          })}
          <div className="pt-4 mt-2 border-t border-[#74A57F]/20">
            <button
              id="mobile-menu-partner-cta"
              onClick={() => handleNavClick('contact')}
              className="w-full flex items-center justify-center gap-2 bg-[#D9A441] text-[#0B2219] py-3 rounded-lg font-bold text-sm shadow-md"
            >
              <span>Partner With Us</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
