import React from 'react';
import {
  MapPin,
  Award,
  ExternalLink,
  BookOpen,
  GraduationCap,
  Sparkles,
  ArrowDown,
  Play,
  Radio,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { useLanguage } from '../context/LanguageContext';
import { TRANSLATIONS } from '../data/translations';

export const HeroSection: React.FC = () => {
  const { language, isArabic } = useLanguage();
  const t = TRANSLATIONS[language].hero;

  // Pre-configured twinkling star coordinates with varying animations and scales
  const stars = [
    { top: '12%', left: '10%', size: 'w-2 h-2', anim: 'animate-twinkle-1', color: 'text-[#D4AF37]' },
    { top: '18%', left: '22%', size: 'w-1.5 h-1.5', anim: 'animate-twinkle-2', color: 'text-white' },
    { top: '25%', left: '8%', size: 'w-2.5 h-2.5', anim: 'animate-twinkle-3', color: 'text-emerald-400' },
    { top: '8%', left: '78%', size: 'w-2 h-2', anim: 'animate-twinkle-2', color: 'text-[#D4AF37]' },
    { top: '22%', left: '88%', size: 'w-3 h-3', anim: 'animate-twinkle-4', color: 'text-white' },
    { top: '15%', left: '65%', size: 'w-1.5 h-1.5', anim: 'animate-twinkle-1', color: 'text-emerald-300' },
    { top: '35%', left: '15%', size: 'w-2 h-2', anim: 'animate-twinkle-3', color: 'text-white' },
    { top: '42%', left: '4%', size: 'w-1.5 h-1.5', anim: 'animate-twinkle-2', color: 'text-[#D4AF37]' },
    { top: '38%', left: '92%', size: 'w-2 h-2', anim: 'animate-twinkle-1', color: 'text-emerald-400' },
    { top: '50%', left: '85%', size: 'w-2.5 h-2.5', anim: 'animate-twinkle-4', color: 'text-[#D4AF37]' },
    { top: '60%', left: '12%', size: 'w-1.5 h-1.5', anim: 'animate-twinkle-2', color: 'text-white' },
    { top: '70%', left: '6%', size: 'w-2 h-2', anim: 'animate-twinkle-3', color: 'text-[#D4AF37]' },
    { top: '65%', left: '90%', size: 'w-1.5 h-1.5', anim: 'animate-twinkle-1', color: 'text-white' },
    { top: '78%', left: '80%', size: 'w-2.5 h-2.5', anim: 'animate-twinkle-2', color: 'text-emerald-400' },
    { top: '85%', left: '20%', size: 'w-2 h-2', anim: 'animate-twinkle-4', color: 'text-[#D4AF37]' },
    { top: '88%', left: '72%', size: 'w-1.5 h-1.5', anim: 'animate-twinkle-3', color: 'text-white' },
  ];

  const scholarOverviewPillars = isArabic
    ? [
        {
          title: 'ماجستير الفلسفة في اللغة العربية (الفصل ۳)',
          institution: 'جامعة إسلامية بهاولبور (IUB)',
          field: 'الأدب التراثي والنقد والبلاغة',
          badge: 'بحث أكاديمي عالي',
          badgeColor: 'text-[#D4AF37] border-[#D4AF37]/40 bg-[#D4AF37]/10',
        },
        {
          title: 'الشهادة العالمية (M.A) في العلوم العربية والإسلامية',
          institution: 'مجلس كنز المدارس باكستان',
          field: 'درس نظامي ۸ سنوات (تقدير ممتاز A+)',
          badge: 'مرتبة الشرف الأولى',
          badgeColor: 'text-emerald-400 border-emerald-500/40 bg-emerald-950/40',
        },
        {
          title: 'باحث متفرغ في اللغة العربية',
          institution: 'المكتب الأكاديمي والتحقيقي (دعوت إسلامي)',
          field: 'علم النحو والصرف وتدقيق المناهج',
          badge: 'التعيين الحالي',
          badgeColor: 'text-red-400 border-red-500/40 bg-red-950/40',
        },
        {
          title: 'مؤسس منصة «كنز العربي»',
          institution: 'منظومة تعليمية رقمية وقناة يوتيوب',
          field: 'تعليم لغة القرآن والدروس المفتوحة',
          badge: 'المبادرة الرائدة',
          badgeColor: 'text-red-400 border-red-500/40 bg-red-950/40',
        },
        {
          title: 'ملكة لغوية وترجمة دقيقة',
          institution: 'العربية الفصحى · الأردية · الإنجليزية · البنجابية',
          field: 'الإعراب، والتحليل التركيبي، ونقد المتون',
          badge: 'كفاءة متعددة اللغات',
          badgeColor: 'text-blue-400 border-blue-500/40 bg-blue-950/40',
        },
        {
          title: 'باحث معتمد واستشهادات علمية',
          institution: 'الملف الأكاديمي على Google Scholar',
          field: 'المقالات والأبحاث المحكمة',
          badge: 'استشهادات بحثية',
          badgeColor: 'text-emerald-300 border-emerald-500/40 bg-emerald-950/40',
        },
      ]
    : [
        {
          title: 'M.Phil. Arabic Scholar (3rd Sem)',
          institution: 'The Islamia University of Bahawalpur',
          field: 'Classical Literature & Rhetoric',
          badge: 'Academic Research',
          badgeColor: 'text-[#D4AF37] border-[#D4AF37]/40 bg-[#D4AF37]/10',
        },
        {
          title: 'M.A. Arabic & Islamic Studies',
          institution: 'Kanz-ul-Madaris Board Pakistan',
          field: '8-Year Dars-e-Nizami (Grade A+)',
          badge: 'First-Class Honors',
          badgeColor: 'text-emerald-400 border-emerald-500/40 bg-emerald-950/40',
        },
        {
          title: 'Full-Time Arabic Researcher',
          institution: 'Dawat-e-Islami Academic Wing',
          field: 'Nahw, Sarf & Textbook Review',
          badge: 'Current Appointment',
          badgeColor: 'text-red-400 border-red-500/40 bg-red-950/40',
        },
        {
          title: 'Founder: "Kanzul Arabi" (کنز العربی)',
          institution: 'Digital EdTech & YouTube Academy',
          field: 'Arabic Pedagogy & Open Lectures',
          badge: 'Flagship Initiative',
          badgeColor: 'text-red-400 border-red-500/40 bg-red-950/40',
        },
        {
          title: 'Multilingual Textual Translation',
          institution: 'Arabic · Urdu · English · Punjabi',
          field: 'Grammar Parsing & I’rab Synthesis',
          badge: 'Language Mastery',
          badgeColor: 'text-blue-400 border-blue-500/40 bg-blue-950/40',
        },
        {
          title: 'Verified Scholar & Citations',
          institution: 'Google Scholar Academic Profile',
          field: 'Articles, Research & Papers',
          badge: 'Verified Citations',
          badgeColor: 'text-emerald-300 border-emerald-500/40 bg-emerald-950/40',
        },
      ];

  return (
    <section className="relative pt-32 pb-20 md:pt-36 md:pb-28 overflow-hidden bg-islamic-pattern">
      {/* Background Subtle Grid Dots Pulsing */}
      <div className="absolute inset-0 bg-islamic-pattern animate-dots-pulse pointer-events-none" />

      {/* Twinkling Stars Floating Layer */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {stars.map((star, idx) => (
          <div
            key={idx}
            className={`absolute flex items-center justify-center ${star.size} ${star.anim} ${star.color}`}
            style={{ top: star.top, left: star.left }}
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full opacity-80">
              <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z" />
            </svg>
          </div>
        ))}
      </div>

      {/* Background Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-br from-[#0F5132]/20 via-[#D4AF37]/10 to-transparent rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -top-10 left-10 w-72 h-72 bg-[#0F5132]/15 rounded-full blur-2xl pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-80 h-80 bg-red-950/20 rounded-full blur-2xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col items-center text-center">
          
          {/* Islamic Bismillah Motif (Traditional Arabic Font, Larger, No Aerab) */}
          <div className="mb-5 flex flex-col items-center select-none">
            <h2 className="font-arabic text-2xl sm:text-3xl md:text-4xl lg:text-[2.6rem] text-[#D4AF37] tracking-wider leading-relaxed drop-shadow-[0_2px_14px_rgba(212,175,55,0.35)]">
              بسم الله الرحمن الرحيم
            </h2>
            <div className="w-28 h-0.5 bg-gradient-to-r from-transparent via-[#D4AF37]/60 to-transparent mt-2" />
          </div>

          {/* High-attraction RED Alert Badge */}
          <div className="mb-5 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-950/70 border border-red-500/70 text-red-300 text-xs font-bold tracking-wide shadow-[0_0_15px_rgba(220,38,38,0.4)] animate-pulse">
            <Radio className="w-3.5 h-3.5 text-red-500 shrink-0" />
            <span>{t.liveBadge}</span>
          </div>

          {/* Centerpiece Profile Photo (SQUARE Executive Frame, Straightened Photo) */}
          <div className="relative mb-7 group">
            {/* Ambient Gold & Emerald Halo */}
            <div className="absolute -inset-3 bg-gradient-to-tr from-[#D4AF37] via-[#0F5132] to-red-600 rounded-3xl blur-lg opacity-75 group-hover:opacity-100 transition duration-500" />
            
            {/* Square Luxury Outer Frame with Ornate Golden Border */}
            <div className="relative w-56 h-56 sm:w-64 sm:h-64 md:w-72 md:h-72 lg:w-80 lg:h-80 rounded-2xl sm:rounded-3xl p-2.5 bg-gradient-to-br from-[#F3DC88] via-[#0F5132] to-[#D4AF37] shadow-2xl border border-[#D4AF37]/60">
              
              {/* Decorative Corner Ornaments for Executive Museum look */}
              <div className="absolute top-1.5 left-1.5 w-3.5 h-3.5 border-t-2 border-l-2 border-[#D4AF37]" />
              <div className="absolute top-1.5 right-1.5 w-3.5 h-3.5 border-t-2 border-r-2 border-[#D4AF37]" />
              <div className="absolute bottom-1.5 left-1.5 w-3.5 h-3.5 border-b-2 border-l-2 border-[#D4AF37]" />
              <div className="absolute bottom-1.5 right-1.5 w-3.5 h-3.5 border-b-2 border-r-2 border-[#D4AF37]" />

              {/* Inner Square Photo Container (Photo Counter-Rotated 1.5° to be Straight) */}
              <div className="w-full h-full rounded-xl sm:rounded-2xl overflow-hidden border-2 border-[#0B192C] bg-[#0B192C] flex items-center justify-center relative shadow-inner">
                <img
                  src={PERSONAL_INFO.defaultPhotoUrl}
                  alt="Muhammad Bilal Shah – Arabic Scholar & Educator"
                  className="w-full h-full object-cover object-[50%_12%] scale-[1.06] rotate-[1.5deg] transition-transform duration-500"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).src =
                      '/assets/aistudio/cae2fb2b-fc2a-4d33-b748-70d3b8f47d90_e7b2e07a.png';
                  }}
                />
              </div>
            </div>

            {/* Verification tag below photo */}
            <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap bg-[#0B192C] border border-[#D4AF37]/80 rounded-full px-4 py-1 text-[11px] font-bold text-[#D4AF37] shadow-xl flex items-center gap-1.5 z-10">
              <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>{t.verifiedScholar}</span>
            </div>
          </div>

          {/* Arabic Calligraphy Name */}
          <h3 className="font-arabic text-2xl sm:text-3xl md:text-4xl text-[#E2E8F0] tracking-wide mt-2 mb-1">
            محمد بلال شاہ
          </h3>

          {/* Main Heading: MUHAMMAD BILAL SHAH */}
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white mb-3">
            <span className="text-white">MUHAMMAD </span>
            <span className="text-gold-gradient">BILAL SHAH</span>
          </h1>

          {/* Location Badge */}
          <div className="flex items-center gap-1.5 text-xs sm:text-sm text-slate-300 bg-slate-900/70 border border-slate-700/80 px-4 py-1.5 rounded-full mb-4 shadow-sm">
            <MapPin className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span className="font-semibold">{t.location}</span>
          </div>

          {/* Tagline / Subtitle */}
          <p className="max-w-3xl text-sm sm:text-base md:text-lg text-slate-200 leading-relaxed font-normal mb-8 px-4 text-balance">
            {t.tagline}
          </p>

          {/* Primary Call-to-Action (CTA) 4 Uniform Equal-Size Boxes: 4 in 1 line on Desktop, 2x2 on Mobile */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 w-full max-w-5xl mb-12">
            
            {/* Box 1: Watch Video Lectures (High-Attraction Red) */}
            <a
              href="#lectures"
              className="w-full h-full min-h-[62px] sm:min-h-[68px] px-3 sm:px-4 py-3 rounded-xl bg-gradient-to-r from-red-600 via-rose-600 to-red-700 hover:from-red-500 hover:to-rose-500 text-white font-bold text-xs sm:text-sm shadow-[0_0_16px_rgba(220,38,38,0.5)] hover:shadow-[0_0_25px_rgba(220,38,38,0.8)] border border-red-400/40 hover:-translate-y-0.5 active:scale-98 transition-all duration-200 flex items-center justify-center text-center gap-2 group"
            >
              <div className="w-5 h-5 rounded-full bg-white text-red-600 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform shadow-sm">
                <Play className="w-3 h-3 fill-current translate-x-0.5" />
              </div>
              <span className="leading-snug">{t.watchLectures}</span>
            </a>

            {/* Box 2: Explore Credentials (Luxury Gold) */}
            <a
              href="#certificates"
              className="w-full h-full min-h-[62px] sm:min-h-[68px] px-3 sm:px-4 py-3 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#E5C358] hover:from-[#E5C358] hover:to-[#F3DC88] text-[#0B192C] font-extrabold text-xs sm:text-sm shadow-lg shadow-[#D4AF37]/25 border border-[#F3DC88]/60 hover:-translate-y-0.5 active:scale-98 transition-all duration-200 flex items-center justify-center text-center gap-2 group"
            >
              <Award className="w-4 h-4 text-[#0B192C] shrink-0 group-hover:rotate-12 transition-transform" />
              <span className="leading-snug">{t.exploreCredentials}</span>
            </a>

            {/* Box 3: Google Scholar Citations (Navy & Gold Accent) */}
            <a
              href={PERSONAL_INFO.googleScholarUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full h-full min-h-[62px] sm:min-h-[68px] px-3 sm:px-4 py-3 rounded-xl bg-gradient-to-r from-[#10243E] to-[#162F52] hover:from-[#162F52] hover:to-[#1E3E6B] text-slate-100 hover:text-white font-bold text-xs sm:text-sm border border-[#D4AF37]/50 hover:border-[#D4AF37] shadow-lg shadow-black/40 hover:-translate-y-0.5 active:scale-98 transition-all duration-200 flex items-center justify-center text-center gap-2 group"
            >
              <GraduationCap className="w-4 h-4 text-[#D4AF37] shrink-0 group-hover:scale-110 transition-transform" />
              <span className="leading-snug">{t.googleScholar}</span>
              <ExternalLink className="w-3 h-3 opacity-60 shrink-0 hidden sm:inline" />
            </a>

            {/* Box 4: Visit Kanzul Arabi Platform (Emerald & Gold Accent) */}
            <a
              href={PERSONAL_INFO.kanzulArabiUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full h-full min-h-[62px] sm:min-h-[68px] px-3 sm:px-4 py-3 rounded-xl bg-gradient-to-r from-[#0F5132] to-[#14663F] hover:from-[#14663F] hover:to-[#187A4B] text-emerald-100 hover:text-white font-bold text-xs sm:text-sm border border-emerald-400/50 hover:border-[#D4AF37] shadow-lg shadow-emerald-950/40 hover:-translate-y-0.5 active:scale-98 transition-all duration-200 flex items-center justify-center text-center gap-2 group"
            >
              <BookOpen className="w-4 h-4 text-[#D4AF37] shrink-0 group-hover:scale-110 transition-transform" />
              <span className="leading-snug">{t.visitKanzulArabi}</span>
              <ExternalLink className="w-3 h-3 opacity-60 shrink-0 hidden sm:inline" />
            </a>

          </div>

          {/* COMPREHENSIVE FIRST-PAGE OVERVIEW GRID */}
          <div className="w-full text-left pt-6 border-t border-slate-800">
            <div className="flex items-center justify-between mb-4">
              <div className="text-xs font-bold uppercase tracking-wider text-[#D4AF37] flex items-center gap-2">
                <Sparkles className="w-4 h-4" />
                <span>{t.overviewHeading}</span>
              </div>
              <span className="text-[11px] text-slate-400">{t.atAGlance}</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {scholarOverviewPillars.map((pillar, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-[#0B192C]/80 border border-slate-800 hover:border-[#D4AF37]/50 transition-all duration-200 shadow-md group"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md border ${pillar.badgeColor}`}>
                      {pillar.badge}
                    </span>
                  </div>
                  <h4 className="text-sm font-bold text-white group-hover:text-[#D4AF37] transition-colors leading-snug">
                    {pillar.title}
                  </h4>
                  <div className="text-xs font-medium text-emerald-400 mt-1">
                    {pillar.institution}
                  </div>
                  <div className="text-[11px] text-slate-400 mt-0.5">
                    {pillar.field}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Smooth Scroll Indicator */}
          <a
            href="#about"
            className="mt-10 inline-flex flex-col items-center text-slate-400 hover:text-red-400 transition-colors"
            aria-label="Scroll to About Me"
          >
            <span className="text-[11px] font-bold tracking-widest uppercase mb-1">{t.exploreFull}</span>
            <ArrowDown className="w-4 h-4 animate-bounce text-red-500" />
          </a>
        </div>
      </div>
    </section>
  );
};
