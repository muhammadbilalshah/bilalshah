import React, { useState, useEffect } from 'react';
import { Menu, X, Globe, Sun, Moon, ShoppingBag, FileText } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import { TRANSLATIONS } from '../data/translations';

interface NavbarProps {
  onOpenResume: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenResume }) => {
  const { language, toggleLanguage, isArabic } = useLanguage();
  const { isDark, toggleTheme } = useTheme();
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

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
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

  // Gentle sequential highlight cycling through nav links
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveBubbleIndex((prev) => (prev + 1) % navLinks.length);
    }, 2400);
    return () => clearInterval(timer);
  }, [navLinks.length]);

  return (
    <>
      {/* Subtle Golden Scroll Progress Bar at very top edge */}
      <div
        className="fixed top-0 left-0 right-0 h-[4px] bg-transparent z-50 pointer-events-none"
        role="progressbar"
        aria-label="Page scroll progress"
        aria-valuenow={Math.round(scrollProgress)}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className="h-full bg-gradient-to-r from-[#b88912] via-[#d4af37] to-[#f3dc88] shadow-[0_0_10px_rgba(212,175,55,0.75)] transition-[width] duration-150 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <header
        className={`fixed top-0 left-0 right-0 z-40 w-full transition-all duration-300 ${
          isScrolled
            ? 'bg-[#f3f4f6]/95 dark:bg-[#141519]/95 backdrop-blur-md shadow-md border-b border-slate-200 dark:border-white/10 py-2.5'
            : 'bg-[#f3f4f6] dark:bg-[#141519] border-b border-slate-200/80 dark:border-white/10 py-3'
        }`}
      >
        <div className="w-full px-4 sm:px-8 lg:px-12">
          <div className="flex items-center justify-between gap-3 lg:gap-6">
            {/* Zone 1: Language Switcher (replacing circular 'ب') + Clean Scholar Name */}
            <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
              <button
                onClick={toggleLanguage}
                title={
                  isArabic
                    ? 'Switch to English'
                    : 'التحويل إلى العربية'
                }
                aria-label="Toggle language between Arabic and English"
                className="group inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-md bg-white dark:bg-[#252730] border border-[#108ce4] text-[11px] sm:text-xs font-bold text-[#10171f] dark:text-white hover:bg-[#108ce4] hover:text-white transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Globe className="w-3.5 h-3.5 text-[#108ce4] group-hover:text-white shrink-0" />
                <span className={isArabic ? 'text-[#108ce4] group-hover:text-white dark:text-[#4cb2ff] font-extrabold' : ''}>العربية</span>
                <span className="opacity-40">|</span>
                <span className={!isArabic ? 'text-[#108ce4] group-hover:text-white dark:text-[#4cb2ff] font-extrabold' : ''}>EN</span>
              </button>

              <a
                href="#"
                className="text-sm sm:text-base font-extrabold tracking-tight text-[#10171f] dark:text-white hover:text-[#108ce4] dark:hover:text-[#108ce4] transition-colors whitespace-nowrap shrink-0"
              >
                {isArabic ? 'محمد بلال شاہ' : 'MUHAMMAD BILAL SHAH'}
              </a>
            </div>

            {/* Zone 2: Clean Typographic Nav Links with sliding #108ce4 underline + Azan Tracksuits Spotlight */}
            <nav className="hidden lg:flex items-center gap-4 xl:gap-6 text-[13px] xl:text-sm font-semibold">
              {/* First-Attention Brand Spotlight: Azan Tracksuits */}
              <a
                href="#azan-tracksuits"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#DD303E] hover:bg-[#c12432] text-white font-bold shadow-sm transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0"
              >
                <ShoppingBag className="w-3.5 h-3.5 shrink-0" />
                <span>{t.azanTracksuits}</span>
              </a>

              {navLinks.map((link, idx) => {
                const isActive = activeBubbleIndex === idx;
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    className={`nav-underline py-1.5 transition-colors whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'nav-underline-active text-[#108ce4]'
                        : 'text-[#444b51] dark:text-slate-200 hover:text-[#108ce4]'
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}
            </nav>

            {/* Zone 3: Theme Slider (ubaidraza.net signature) + Primary Action Button */}
            <div className="flex items-center gap-2.5 shrink-0">
              <button
                onClick={toggleTheme}
                aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
                title={isDark ? 'Light Mode' : 'Dark Mode'}
                className="theme-toggle-slider shrink-0"
              >
                <Sun className={`w-3.5 h-3.5 relative z-10 transition-colors ${!isDark ? 'text-white' : 'text-slate-400'}`} />
                <Moon className={`w-3.5 h-3.5 relative z-10 transition-colors ${isDark ? 'text-white' : 'text-[#444b51]'}`} />
                <span className="theme-toggle-knob" />
              </button>

              <button
                onClick={onOpenResume}
                className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md bg-[#235088] hover:bg-[#0056bd] text-white text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>{t.viewCV}</span>
              </button>

              {/* Mobile Menu Toggle */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden p-1.5 text-[#108ce4] hover:bg-white dark:hover:bg-[#252730] rounded-md transition-colors cursor-pointer"
                aria-label="Toggle Navigation"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>

          {/* Mobile Dropdown Menu */}
          {isMobileMenuOpen && (
            <div className="lg:hidden mt-3 p-4 bg-white dark:bg-[#191a1f] border border-slate-200 dark:border-white/10 rounded-xl shadow-xl flex flex-col gap-3">
              {/* Mobile Spotlight: Azan Tracksuits */}
              <a
                href="#azan-tracksuits"
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-full py-2.5 px-4 rounded-lg bg-[#DD303E] hover:bg-[#c12432] text-white text-xs font-bold flex items-center justify-center gap-2 shadow-sm"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>{t.azanTracksuits}</span>
              </a>

              <div className="grid grid-cols-2 gap-2">
                {navLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-xs font-semibold py-2.5 px-3 rounded-lg bg-[#f3f4f6] dark:bg-[#252730] text-[#444b51] dark:text-slate-200 hover:text-[#108ce4] transition-colors text-center"
                  >
                    {link.label}
                  </a>
                ))}
              </div>

              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onOpenResume();
                }}
                className="w-full py-2.5 px-4 text-xs font-bold text-white bg-[#235088] hover:bg-[#0056bd] rounded-lg flex items-center justify-center gap-2 cursor-pointer"
              >
                <FileText className="w-4 h-4" />
                <span>{t.viewCV}</span>
              </button>
            </div>
          )}
        </div>
      </header>
    </>
  );
};
