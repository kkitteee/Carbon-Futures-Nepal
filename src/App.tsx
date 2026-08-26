import React, { useState, useEffect } from 'react';
import { PageId } from './types';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomeHero } from './components/HomeHero';
import { HomeIntro } from './components/HomeIntro';
import { HomeServicesTeaser } from './components/HomeServicesTeaser';
import { HomeWorkTeaser } from './components/HomeWorkTeaser';
import { HomeClosingCTA } from './components/HomeClosingCTA';
import { AboutPage } from './components/AboutPage';
import { WhatWeDoPage } from './components/WhatWeDoPage';
import { HowWeWorkPage } from './components/HowWeWorkPage';
import { InsightsPage } from './components/InsightsPage';
import { ContactPage } from './components/ContactPage';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>('home');
  const [targetAnchor, setTargetAnchor] = useState<string | undefined>(undefined);

  // Sync state with browser hash routing for authentic multi-page URL navigation
  useEffect(() => {
    const parseHash = () => {
      const hash = window.location.hash.replace(/^#\/?/, '');
      if (!hash) {
        setCurrentPage('home');
        setTargetAnchor(undefined);
        return;
      }

      const parts = hash.split('#');
      const route = parts[0] as PageId;
      const validPages: PageId[] = [
        'home',
        'about',
        'what-we-do',
        'how-we-work',
        'insights',
        'contact'
      ];

      if (validPages.includes(route)) {
        setCurrentPage(route);
        setTargetAnchor(parts[1]);
      } else {
        setCurrentPage('home');
      }
    };

    parseHash();
    window.addEventListener('hashchange', parseHash);
    return () => window.removeEventListener('hashchange', parseHash);
  }, []);

  const handleNavigate = (page: PageId, anchor?: string) => {
    setCurrentPage(page);
    setTargetAnchor(anchor);
    if (anchor) {
      window.location.hash = `${page}#${anchor}`;
    } else {
      window.location.hash = page === 'home' ? '' : page;
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F9FBF9] text-[#1D2B24]">
      {/* Global Header / Navigation */}
      <Navbar currentPage={currentPage} onNavigate={handleNavigate} />

      {/* Main Multi-Page Content Area */}
      <main className="flex-1">
        {currentPage === 'home' && (
          <div id="page-home" className="animate-in fade-in duration-300">
            {/* Section 1: Hero */}
            <HomeHero onNavigate={handleNavigate} />
            
            {/* Section 2: Introduction */}
            <HomeIntro onNavigate={handleNavigate} />
            
            {/* Section 3: What We Do Teaser (4 service areas) */}
            <HomeServicesTeaser onNavigate={handleNavigate} />
            
            {/* Section 4: How We Work Teaser (4 operating principles) */}
            <HomeWorkTeaser onNavigate={handleNavigate} />
            
            {/* Section 5: Closing CTA */}
            <HomeClosingCTA onNavigate={handleNavigate} />
          </div>
        )}

        {currentPage === 'about' && (
          <div id="page-about" className="animate-in fade-in duration-300">
            <AboutPage onNavigate={handleNavigate} targetAnchor={targetAnchor} />
          </div>
        )}

        {currentPage === 'what-we-do' && (
          <div id="page-what-we-do" className="animate-in fade-in duration-300">
            <WhatWeDoPage onNavigate={handleNavigate} targetAnchor={targetAnchor} />
          </div>
        )}

        {currentPage === 'how-we-work' && (
          <div id="page-how-we-work" className="animate-in fade-in duration-300">
            <HowWeWorkPage onNavigate={handleNavigate} targetAnchor={targetAnchor} />
          </div>
        )}

        {currentPage === 'insights' && (
          <div id="page-insights" className="animate-in fade-in duration-300">
            <InsightsPage onNavigate={handleNavigate} />
          </div>
        )}

        {currentPage === 'contact' && (
          <div id="page-contact" className="animate-in fade-in duration-300">
            <ContactPage onNavigate={handleNavigate} />
          </div>
        )}
      </main>

      {/* Global Footer */}
      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
