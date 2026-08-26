import React, { useState } from 'react';
import { PageId, InsightArticle } from '../types';
import { INSIGHT_ARTICLES } from '../data/siteData';
import { 
  BookOpen, 
  Calendar, 
  Clock, 
  User, 
  ArrowRight, 
  X, 
  Share2, 
  Check, 
  Tag, 
  ArrowLeft, 
  Filter 
} from 'lucide-react';

interface InsightsPageProps {
  onNavigate: (page: PageId) => void;
}

export const InsightsPage: React.FC<InsightsPageProps> = ({ onNavigate }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [readingArticle, setReadingArticle] = useState<InsightArticle | null>(null);
  const [copied, setCopied] = useState(false);

  const categories = ['All', 'Carbon Markets', 'Policy & NDCs', 'Clean Energy', 'Founding Vision'];

  const filteredArticles = selectedCategory === 'All'
    ? INSIGHT_ARTICLES
    : INSIGHT_ARTICLES.filter(a => a.category === selectedCategory);

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div id="insights-page" className="pt-24 pb-20 bg-[#F9FBF9]">
      
      {/* Header Banner */}
      <section className="bg-[#1B4332] text-white py-16 sm:py-20 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1800&q=80"
            alt="Himalayan mountain peaks and research context"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B2219] via-[#1B4332]/90 to-[#133125]/90" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 bg-[#133125] border border-[#D9A441]/40 px-3.5 py-1 rounded-full text-xs font-semibold text-[#D9A441] mb-4">
            <span>Thought Leadership & Research</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white mb-6">
            Insights & Commentary
          </h1>
          <p className="text-lg sm:text-xl text-gray-200 font-light max-w-3xl leading-relaxed">
            In-depth analysis on Nepal’s carbon market potential, Article 6 policy developments, rural energy technologies, and community governance.
          </p>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-2 mt-8 pt-6 border-t border-[#74A57F]/30">
            <span className="text-xs font-bold uppercase tracking-wider text-gray-300 mr-2 flex items-center gap-1.5">
              <Filter className="w-3.5 h-3.5 text-[#D9A441]" />
              Filter by:
            </span>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`text-xs sm:text-sm font-semibold px-3.5 py-1.5 rounded-lg transition-all ${
                  selectedCategory === cat
                    ? 'bg-[#D9A441] text-[#0B2219] shadow-md'
                    : 'bg-white/10 text-gray-200 hover:bg-white/20'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Main Articles Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredArticles.map((article) => (
            <article
              key={article.id}
              onClick={() => setReadingArticle(article)}
              className="bg-white rounded-3xl border border-gray-200 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col justify-between group cursor-pointer"
            >
              <div>
                {/* Featured Image */}
                <div className="relative h-60 overflow-hidden">
                  <img
                    src={article.featuredImage}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-[#1B4332]/90 backdrop-blur-md text-[#D9A441] border border-[#74A57F]/30 text-xs font-bold px-3 py-1 rounded-md">
                      {article.category}
                    </span>
                  </div>
                </div>

                {/* Article Info */}
                <div className="p-6 sm:p-8 space-y-3">
                  <div className="flex items-center gap-4 text-xs text-gray-500 font-medium">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-[#74A57F]" />
                      {article.date}
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-[#74A57F]" />
                      {article.readTime}
                    </span>
                  </div>

                  <h3 className="font-serif text-2xl font-bold text-[#1B4332] group-hover:text-[#2D6A4F] transition-colors leading-tight">
                    {article.title}
                  </h3>

                  <p className="text-sm text-gray-600 leading-relaxed font-normal">
                    {article.summary}
                  </p>

                  <div className="pt-2 flex items-center gap-2 text-xs text-gray-500">
                    <User className="w-3.5 h-3.5 text-[#D9A441]" />
                    <span className="font-semibold text-gray-800">{article.author}</span>
                    <span className="text-gray-400">({article.authorRole})</span>
                  </div>
                </div>
              </div>

              {/* Read Action Footer */}
              <div className="px-6 sm:px-8 py-4 bg-[#F9FBF9] border-t border-gray-100 flex items-center justify-between">
                <div className="flex flex-wrap gap-1.5">
                  {article.tags.slice(0, 2).map((tag, tIdx) => (
                    <span key={tIdx} className="text-[11px] bg-gray-200/70 text-gray-700 px-2 py-0.5 rounded">
                      #{tag}
                    </span>
                  ))}
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1B4332] group-hover:text-[#D9A441] transition-colors">
                  <span>Read Article</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </span>
              </div>
            </article>
          ))}
        </div>

      </div>

      {/* Full Article Reader Modal / Drawer */}
      {readingArticle && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-[#0B2219]/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200">
          <div className="bg-white w-full max-w-4xl rounded-3xl shadow-2xl overflow-hidden my-8 max-h-[90vh] flex flex-col">
            
            {/* Modal Header Controls */}
            <div className="bg-[#1B4332] text-white px-6 py-4 flex items-center justify-between border-b border-[#74A57F]/30 shrink-0">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#D9A441]">
                <BookOpen className="w-4 h-4" />
                <span>Nepal Carbon Futures Insights</span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={handleShare}
                  className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-gray-200 hover:text-white text-xs flex items-center gap-1.5 transition-colors"
                  title="Share link"
                >
                  {copied ? <Check className="w-4 h-4 text-[#D9A441]" /> : <Share2 className="w-4 h-4" />}
                  <span>{copied ? 'Copied' : 'Share'}</span>
                </button>
                <button
                  onClick={() => setReadingArticle(null)}
                  className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-gray-200 hover:text-white transition-colors"
                  aria-label="Close modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Modal Scrollable Body */}
            <div className="overflow-y-auto p-6 sm:p-10 space-y-6">
              
              {/* Category & Meta */}
              <div className="flex flex-wrap items-center gap-3 text-xs text-gray-500">
                <span className="bg-[#1B4332] text-[#D9A441] px-2.5 py-1 rounded font-bold uppercase">
                  {readingArticle.category}
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-[#74A57F]" />
                  {readingArticle.date}
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-[#74A57F]" />
                  {readingArticle.readTime}
                </span>
              </div>

              {/* Title */}
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1B4332] leading-tight">
                {readingArticle.title}
              </h2>

              {/* Author byline */}
              <div className="flex items-center gap-3 p-4 bg-[#F9FBF9] rounded-xl border border-gray-200">
                <div className="w-10 h-10 rounded-full bg-[#1B4332] text-[#D9A441] flex items-center justify-center font-bold font-serif text-sm">
                  {readingArticle.author.slice(0, 2).toUpperCase()}
                </div>
                <div>
                  <h4 className="text-sm font-bold text-gray-900">{readingArticle.author}</h4>
                  <p className="text-xs text-gray-500">{readingArticle.authorRole}</p>
                </div>
              </div>

              {/* Featured Image inside reader */}
              <div className="rounded-2xl overflow-hidden shadow-md max-h-96">
                <img
                  src={readingArticle.featuredImage}
                  alt={readingArticle.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Summary Highlight Box */}
              <div className="p-5 bg-[#1B4332]/5 border-l-4 border-[#D9A441] rounded-r-xl">
                <p className="text-base font-serif italic text-gray-800 leading-relaxed">
                  "{readingArticle.summary}"
                </p>
              </div>

              {/* Paragraphs Content */}
              <div className="space-y-4 text-base sm:text-lg text-gray-800 leading-relaxed font-normal">
                {readingArticle.content.map((paragraph, pIdx) => (
                  <p key={pIdx}>
                    {paragraph}
                  </p>
                ))}
              </div>

              {/* Tags and Close */}
              <div className="pt-6 border-t border-gray-200 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-2">
                  <Tag className="w-4 h-4 text-[#74A57F]" />
                  {readingArticle.tags.map((tag, tIdx) => (
                    <span key={tIdx} className="bg-gray-100 text-gray-700 text-xs px-2.5 py-1 rounded-md">
                      #{tag}
                    </span>
                  ))}
                </div>

                <button
                  onClick={() => setReadingArticle(null)}
                  className="inline-flex items-center gap-2 bg-[#1B4332] text-white px-5 py-2.5 rounded-xl font-semibold text-sm hover:bg-[#0B2219] transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back to All Articles</span>
                </button>
              </div>

            </div>

          </div>
        </div>
      )}

    </div>
  );
};
