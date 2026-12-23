import React, { useState, useEffect } from 'react';
import { Menu, X, Award, GraduationCap, Globe, ShoppingBag } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { useLanguage } from '../context/LanguageContext';
import { TRANSLATIONS } from '../data/translations';

interface NavbarProps {
  onOpenResume: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenResume }) => {
  const { language, toggleLanguage, isArabic } = useLanguage();
  const t = TRANSLATIONS[language].nav;

  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeBubbleIndex, setActiveBubbleIndex] = useState(0);

  const navLinks = [
    { label: t.about, href: '#about' },
    { label: t.expertise, href: '#expertise' },
    { label: t.experience, href: '#experience' },
    { label: t.education, href: '#education' },
    { label: t.credentials, href: '#certificates' },
  ];

  // Track scroll depth
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const progress = (window.scrollY / totalHeight) * 100;
        setScrollProgress(Math.min(100, Math.max(0, progress)));
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Sequentially illuminate bubbles one by one
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveBubbleIndex((prev) => (prev + 1) % navLinks.length);
    }, 2200);
    return () => clearInterval(timer);
  }, [navLinks.length]);

  return (
    <>
      {/* Subtle Golden Scroll Depth Progress Bar */}
      <div
        className="fixed top-0 left-0 right-0 h-[2.5px] sm:h-[3px] bg-black/20 z-50 pointer-events-none"
        role="progressbar"
        aria-label="Page scroll progress"
        aria-valuenow={Math.round(scrollProgress)}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className="h-full bg-gradient-to-r from-[#AA8010] via-[#D4AF37] to-[#F3DC88] shadow-[0_0_8px_rgba(212,175,55,0.75)] transition-[width] duration-150 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#0B192C]/95 backdrop-blur-md border-b border-[#D4AF37]/25 shadow-xl shadow-black/30 py-2.5'
            : 'bg-[#0B192C]/75 backdrop-blur-sm py-3.5 border-b border-white/5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-2 lg:gap-4">
            
            {/* Zone 1: Language Switcher Button (Replaced circular 'ب' icon) + Scholar Name */}
            <div className="flex items-center gap-3 shrink-0">
              {/* Prominent High-Visibility Bilingual Switcher Button */}
              <button
                onClick={toggleLanguage}
                title={
                  isArabic
                    ? 'Switch to English / کلک کریں انگریزی میں پڑھنے کے لیے'
                    : 'التحويل إلى العربية / کلک کریں عربی میں پڑھنے کے لیے'
                }
                className="flex items-center gap-2 px-3 sm:px-3.5 py-1.5 rounded-full bg-gradient-to-r from-[#10243E] via-[#0F5132] to-[#10243E] hover:from-[#18365D] hover:to-[#12633E] border-2 border-[#D4AF37] text-xs font-bold text-white shadow-[0_0_15px_rgba(212,175,55,0.45)] transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer group"
                aria-label="Toggle language between Arabic and English"
              >
                <Globe className="w-4 h-4 text-[#D4AF37] group-hover:rotate-45 transition-transform shrink-0" />
                <div className="flex flex-col text-left leading-tight">
                  <div className="flex items-center gap-1.5 text-xs font-extrabold">
                    <span className={isArabic ? 'text-[#D4AF37]' : 'text-slate-300'}>العربية</span>
                    <span className="text-slate-500 font-normal">|</span>
                    <span className={!isArabic ? 'text-[#D4AF37]' : 'text-slate-300'}>English</span>
                  </div>
                  <span className="text-[9px] text-emerald-300 font-normal hidden md:inline">
                    {isArabic ? 'قراءة بالإنجليزية' : 'للقراءة بالعربية'}
                  </span>
                </div>
              </button>

              {/* Scholar Name */}
              <a
                href="#"
                className="flex flex-col text-sm sm:text-base font-extrabold tracking-tight text-[#F8FAFC] hover:text-[#D4AF37] transition-colors whitespace-nowrap"
              >
                <span>{isArabic ? 'محمد بلال شاہ' : 'MUHAMMAD BILAL SHAH'}</span>
                <span className="text-[10px] font-normal text-[#D4AF37] tracking-wider uppercase">
                  {isArabic ? 'باحث ومحاضر لغوي' : 'Arabic Scholar & Researcher'}
                </span>
              </a>
            </div>

            {/* Zone 2: Navigation Links inside Sequentially Illuminating Bubbles + Spotlight Brand */}
            <nav className="hidden lg:flex items-center gap-1.5 xl:gap-2 text-xs font-medium">
              {/* Standout First-Attention Spotlight: Azan Tracksuits */}
              <a
                href="#azan-tracksuits"
                className="px-3 xl:px-3.5 py-1.5 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#F3DC88] to-[#D4AF37] hover:from-[#F3DC88] hover:to-[#D4AF37] text-[#0B192C] font-extrabold border border-white/50 shadow-[0_0_18px_rgba(212,175,55,0.65)] hover:shadow-[0_0_26px_rgba(212,175,55,0.95)] transition-all duration-300 hover:scale-105 whitespace-nowrap shrink-0 flex items-center gap-1.5 relative"
              >
                <span className="relative flex h-2 w-2 shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-600 opacity-85" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-red-600" />
                </span>
                <ShoppingBag className="w-3.5 h-3.5 text-[#0B192C] shrink-0" />
                <span>{t.azanTracksuits}</span>
              </a>

              {navLinks.map((link, idx) => {
                const isIlluminated = activeBubbleIndex === idx;
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    className={`px-2.5 xl:px-3 py-1.5 rounded-full transition-all duration-500 whitespace-nowrap shrink-0 flex items-center gap-1.5 relative ${
                      isIlluminated
                        ? 'bubble-illuminated bg-gradient-to-r from-[#D4AF37]/25 via-red-950/40 to-[#0F5132]/30 text-white font-bold border border-[#D4AF37]'
                        : 'bg-slate-900/60 hover:bg-slate-800/80 text-slate-300 hover:text-white border border-slate-700/60 hover:border-[#D4AF37]/40'
                    }`}
                  >
                    {isIlluminated && (
                      <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-ping inline-block" />
                    )}
                    <span>{link.label}</span>
                  </a>
                );
              })}
            </nav>

            {/* Zone 3: Primary Actions (Google Scholar & High-attraction RED CV button) */}
            <div className="hidden sm:flex items-center gap-2 shrink-0">
              <a
                href={PERSONAL_INFO.googleScholarUrl}
                target="_blank"
                rel="noopener noreferrer"
                title="Google Scholar Profile"
                className="px-2.5 xl:px-3 py-1.5 text-xs font-semibold text-slate-200 hover:text-white bg-[#10243E] hover:bg-[#1A365D] border border-slate-700 hover:border-[#D4AF37]/60 rounded-full transition-all whitespace-nowrap shrink-0 flex items-center gap-1.5"
              >
                <GraduationCap className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span className="hidden xl:inline">{t.scholarCitations}</span>
              </a>

              <button
                onClick={onOpenResume}
                className="px-3.5 xl:px-4 py-1.5 text-xs font-bold text-white bg-gradient-to-r from-red-600 via-rose-600 to-red-700 hover:from-red-500 hover:to-rose-500 rounded-full transition-all shadow-[0_0_15px_rgba(220,38,38,0.5)] hover:shadow-[0_0_22px_rgba(220,38,38,0.8)] whitespace-nowrap shrink-0 flex items-center gap-1.5 active:scale-95"
              >
                <Award className="w-3.5 h-3.5 text-white" />
                <span>{t.viewCV}</span>
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 text-slate-300 hover:text-white focus:outline-none"
              aria-label="Toggle Navigation"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Dropdown Menu with Language Switcher */}
          {isMobileMenuOpen && (
            <div className="lg:hidden mt-3 p-4 bg-[#0B192C]/98 backdrop-blur-xl border border-[#D4AF37]/30 rounded-2xl shadow-2xl flex flex-col gap-3 animate-in fade-in duration-200">
              {/* Mobile Language Switcher */}
              <button
                onClick={() => {
                  toggleLanguage();
                  setIsMobileMenuOpen(false);
                }}
                className="w-full py-2 px-3 rounded-xl bg-gradient-to-r from-[#10243E] via-[#0F5132]/60 to-[#10243E] border border-[#D4AF37]/70 text-xs font-bold text-white flex items-center justify-center gap-2"
              >
                <Globe className="w-4 h-4 text-[#D4AF37]" />
                <span>{isArabic ? 'التحويل إلى الإنجليزية (Switch to English)' : 'اقرأ باللغة العربية (Read in Arabic)'}</span>
              </button>

              {/* Mobile Spotlight: Azan Tracksuits */}
              <a
                href="#azan-tracksuits"
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-full py-2.5 px-3 rounded-xl bg-gradient-to-r from-[#D4AF37] via-[#F3DC88] to-[#D4AF37] text-[#0B192C] text-xs font-extrabold flex items-center justify-center gap-2 shadow-[0_0_18px_rgba(212,175,55,0.5)]"
              >
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-600 opacity-85" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-red-600" />
                </span>
                <ShoppingBag className="w-4 h-4 text-[#0B192C]" />
                <span>{t.azanTracksuits}</span>
              </a>

              <div className="grid grid-cols-2 gap-2">
                {navLinks.map((link, idx) => {
                  const isIlluminated = activeBubbleIndex === idx;
                  return (
                    <a
                      key={link.label}
                      href={link.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={`text-xs font-medium py-2 px-3 rounded-full transition-colors text-center ${
                        isIlluminated
                          ? 'bg-red-950/50 border border-red-500/80 text-white font-bold'
                          : 'bg-slate-800/60 text-slate-300 hover:text-white border border-slate-700/60'
                      }`}
                    >
                      {link.label}
                    </a>
                  );
                })}
              </div>

              <div className="pt-2 border-t border-slate-700/60 flex flex-col gap-2">
                <a
                  href={PERSONAL_INFO.googleScholarUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2 px-3 text-xs font-semibold text-center text-slate-200 bg-[#10243E] border border-slate-700 rounded-full flex items-center justify-center gap-2"
                >
                  <GraduationCap className="w-4 h-4 text-[#D4AF37]" />
                  <span>Google Scholar Citations</span>
                </a>

                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    onOpenResume();
                  }}
                  className="w-full py-2.5 px-3 text-xs font-bold text-center text-white bg-gradient-to-r from-red-600 to-rose-600 rounded-full shadow-lg shadow-red-900/40 flex items-center justify-center gap-2"
                >
                  <Award className="w-4 h-4" />
                  <span>{t.viewCV}</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </header>
    </>
  );
};
