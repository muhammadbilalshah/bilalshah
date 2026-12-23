import React from 'react';
import {
  MapPin,
  Award,
  ExternalLink,
  ShoppingBag,
  GraduationCap,
  ArrowDown,
  Play,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { useLanguage } from '../context/LanguageContext';
import { TRANSLATIONS } from '../data/translations';

export const HeroSection: React.FC = () => {
  const { language, isArabic } = useLanguage();
  const t = TRANSLATIONS[language].hero;

  const stars = [
    { top: '14%', left: '6%', size: 'w-2 h-2', anim: 'animate-twinkle-1', color: 'text-[#f3dc88]' },
    { top: '26%', left: '18%', size: 'w-1.5 h-1.5', anim: 'animate-twinkle-2', color: 'text-white/80' },
    { top: '10%', left: '46%', size: 'w-2 h-2', anim: 'animate-twinkle-3', color: 'text-[#d4af37]' },
    { top: '76%', left: '12%', size: 'w-1.5 h-1.5', anim: 'animate-twinkle-2', color: 'text-[#f3dc88]' },
    { top: '82%', left: '44%', size: 'w-2 h-2', anim: 'animate-twinkle-4', color: 'text-white/70' },
    { top: '16%', left: '90%', size: 'w-2.5 h-2.5', anim: 'animate-twinkle-2', color: 'text-[#f3dc88]' },
    { top: '70%', left: '94%', size: 'w-2 h-2', anim: 'animate-twinkle-1', color: 'text-[#d4af37]' },
  ];

  const scholarOverviewPillars = isArabic
    ? [
        {
          title: 'ماجستير الفلسفة في اللغة العربية (الفصل ۳)',
          institution: 'جامعة إسلامية بهاولبور (IUB)',
          field: 'الأدب التراثي والنقد والبلاغة',
          label: 'بحث أكاديمي عالي',
        },
        {
          title: 'الشهادة العالمية (M.A) في العلوم العربية والإسلامية',
          institution: 'مجلس كنز المدارس باكستان',
          field: 'درس نظامي ۸ سنوات · تقدير ممتاز A+',
          label: 'مرتبة الشرف الأولى',
        },
        {
          title: 'باحث متفرغ في اللغة العربية',
          institution: 'المكتب الأكاديمي والتحقيقي (دعوت إسلامي)',
          field: 'علم النحو والصرف وتدقيق المناهج',
          label: 'التعيين الحالي',
        },
        {
          title: 'مؤسس منصة «كنز العربي»',
          institution: 'منظومة تعليمية رقمية وقناة يوتيوب',
          field: 'تعليم لغة القرآن والدروس المفتوحة',
          label: 'المبادرة الرائدة',
        },
        {
          title: 'ملكة لغوية وترجمة دقيقة',
          institution: 'العربية · الأردية · الإنجليزية · البنجابية',
          field: 'الإعراب والتحليل التركيبي ونقد المتون',
          label: 'كفاءة متعددة اللغات',
        },
        {
          title: 'باحث معتمد واستشهادات علمية',
          institution: 'الملف الأكاديمي على Google Scholar',
          field: 'المقالات والأبحاث المحكمة',
          label: 'توثيق بحثي',
        },
      ]
    : [
        {
          title: 'M.Phil. Arabic Scholar (3rd Sem)',
          institution: 'The Islamia University of Bahawalpur',
          field: 'Classical Literature & Rhetoric',
          label: 'Academic Research',
        },
        {
          title: 'M.A. Arabic & Islamic Studies',
          institution: 'Kanz-ul-Madaris Board Pakistan',
          field: '8-Year Dars-e-Nizami · Grade A+',
          label: 'First-Class Honors',
        },
        {
          title: 'Full-Time Arabic Researcher',
          institution: 'Dawat-e-Islami Academic Wing',
          field: 'Nahw, Sarf & Textbook Review',
          label: 'Current Appointment',
        },
        {
          title: 'Founder: Kanzul Arabi (کنز العربی)',
          institution: 'Digital EdTech & YouTube Academy',
          field: 'Arabic Pedagogy & Open Lectures',
          label: 'Flagship Initiative',
        },
        {
          title: 'Multilingual Textual Translation',
          institution: 'Arabic · Urdu · English · Punjabi',
          field: 'Grammar Parsing & I’rab Synthesis',
          label: 'Language Mastery',
        },
        {
          title: 'Verified Scholar & Citations',
          institution: 'Google Scholar Academic Profile',
          field: 'Articles, Research & Papers',
          label: 'Research Profile',
        },
      ];

  return (
    <section className="relative pt-[60px] sm:pt-[64px] bg-white dark:bg-[#141519] transition-colors duration-200">
      {/* FULL-WIDTH CINEMATIC OPENING BANNER */}
      <div className="relative w-full overflow-hidden bg-[#10201c]">
        {/* New Sunlit Classical Islamic Courtyard & Golden Arches Backdrop */}
        <img
          src="/hero-palace.jpg"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-90"
          referrerPolicy="no-referrer"
        />

        {/* Warm Emerald-Bronze & Radiant Golden-Saffron Contrast Scrim */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#0b1b18]/80 via-[#17120a]/55 to-[#0b1b18]/86"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(245,158,11,0.22),transparent_58%)]"
        />

        {/* Subtle Twinkling Stars */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {stars.map((star, idx) => (
            <div
              key={idx}
              className={`absolute flex items-center justify-center ${star.size} ${star.anim} ${star.color}`}
              style={{ top: star.top, left: star.left }}
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full opacity-75">
                <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z" />
              </svg>
            </div>
          ))}
        </div>

        {/* Main Hero Content Spanning Full Screen Width */}
        <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 relative z-10 py-8 sm:py-12 lg:py-14">
          {/* Centered Bismillah at Top Center of Full Banner (NO Aerab) */}
          <div className="w-full text-center mb-8 sm:mb-10 animate-hero-in">
            <h2 className="font-arabic text-3xl sm:text-5xl lg:text-[3.25rem] text-[#f7e29a] tracking-wide leading-relaxed select-none drop-shadow-[0_3px_16px_rgba(0,0,0,0.65)]">
              بسم الله الرحمن الرحيم
            </h2>
            <div className="mx-auto mt-3 w-40 sm:w-56 h-[2px] bg-gradient-to-r from-transparent via-[#f3dc88] to-transparent" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Commanding Portrait Column (First on Mobile, Large Right Focal Anchor on Desktop) */}
            <div className="lg:col-span-6 lg:order-2 flex justify-center lg:justify-end animate-hero-in">
              <div className="relative">
                {/* Crisp Straight-Edged Professional Square Portrait Frame (STRICTLY LOCKED) */}
                <div className="relative w-72 h-72 sm:w-[380px] sm:h-[380px] md:w-[430px] md:h-[430px] lg:w-[460px] lg:h-[460px] xl:w-[530px] xl:h-[530px] 2xl:w-[580px] 2xl:h-[580px] p-1.5 bg-gradient-to-br from-[#f7e29a] via-[#d97706] to-[#0e3a32] shadow-[0_24px_56px_-14px_rgba(0,0,0,0.75)]">
                  <div className="w-full h-full overflow-hidden bg-[#10201c] border border-[#f7e29a]/40">
                    <img
                      src="/profile-studio-coat.jpg"
                      alt="Muhammad Bilal Shah – Official Scholar Portrait"
                      className="w-full h-full object-cover object-top"
                      referrerPolicy="no-referrer"
                      onError={(e) => {
                        (e.currentTarget as HTMLImageElement).src = PERSONAL_INFO.defaultPhotoUrl;
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Identity & Tagline Column */}
            <div className="lg:col-span-6 lg:order-1 text-center lg:text-start flex flex-col items-center lg:items-start animate-hero-in">
              {/* Urdu / Arabic Name */}
              <p className="font-arabic text-2xl sm:text-3xl lg:text-4xl text-white mb-1 drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)]">
                محمد بلال شاہ
              </p>

              {/* Oversized Commanding Display Name */}
              <h1 className="text-3xl sm:text-5xl xl:text-[3.75rem] font-extrabold tracking-tight text-white leading-[1.08] mb-4 text-balance drop-shadow-[0_2px_14px_rgba(0,0,0,0.6)]">
                MUHAMMAD{' '}
                <span className="text-[#f7e29a]">BILAL SHAH</span>
              </h1>

              {/* Crisp Tagline */}
              <p className="max-w-2xl text-sm sm:text-base lg:text-lg text-slate-100 leading-relaxed mb-5 text-balance drop-shadow-[0_1px_8px_rgba(0,0,0,0.7)]">
                {t.tagline}
              </p>

              {/* Clean Unboxed Metadata */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 text-xs sm:text-sm text-slate-100 drop-shadow-[0_1px_6px_rgba(0,0,0,0.65)]">
                <span className="inline-flex items-center gap-1.5 font-semibold text-[#f7e29a]">
                  <MapPin className="w-4 h-4 shrink-0" />
                  {t.location}
                </span>
                <span aria-hidden="true" className="text-white/50">·</span>
                <span className="text-slate-100">{t.verifiedScholar}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Crisp Golden-Saffron Bottom Accent Rule */}
        <div
          aria-hidden="true"
          className="h-[3px] w-full bg-gradient-to-r from-[#0e3a32] via-[#f59e0b] to-[#d97706]"
        />
      </div>

      {/* CLEAN ACTION & EXECUTIVE OVERVIEW BAND (ubaidraza.net crisp white/dark rhythm) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        {/* 4 Uniform Equal-Size CTA Boxes: 1 line on Desktop, 2x2 on Mobile */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 w-full max-w-6xl mx-auto mb-14">
          <a
            href="#lectures"
            className="w-full h-full min-h-[60px] sm:min-h-[64px] px-3 sm:px-4 py-3 rounded-lg bg-[#DD303E] hover:bg-[#c12432] text-white font-bold text-xs sm:text-sm shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 flex items-center justify-center text-center gap-2"
          >
            <Play className="w-4 h-4 fill-white shrink-0" />
            <span className="leading-snug">{t.watchLectures}</span>
          </a>

          <a
            href="#certificates"
            className="w-full h-full min-h-[60px] sm:min-h-[64px] px-3 sm:px-4 py-3 rounded-lg bg-[#108ce4] hover:bg-[#0056bd] text-white font-bold text-xs sm:text-sm shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 flex items-center justify-center text-center gap-2"
          >
            <Award className="w-4 h-4 shrink-0" />
            <span className="leading-snug">{t.exploreCredentials}</span>
          </a>

          <a
            href={PERSONAL_INFO.googleScholarUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full h-full min-h-[60px] sm:min-h-[64px] px-3 sm:px-4 py-3 rounded-lg bg-[#235088] hover:bg-[#1a3e6b] text-white font-bold text-xs sm:text-sm shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 flex items-center justify-center text-center gap-2"
          >
            <GraduationCap className="w-4 h-4 shrink-0" />
            <span className="leading-snug">{t.googleScholar}</span>
            <ExternalLink className="w-3 h-3 opacity-75 shrink-0 hidden sm:inline" />
          </a>

          <a
            href="#azan-tracksuits"
            className="group w-full h-full min-h-[60px] sm:min-h-[64px] px-3 sm:px-4 py-3 rounded-lg bg-[#f3f4f6] dark:bg-[#252730] hover:bg-[#DD303E] dark:hover:bg-[#DD303E] text-[#10171f] dark:text-white hover:text-white border border-[#DD303E]/60 hover:border-[#DD303E] font-bold text-xs sm:text-sm shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 flex items-center justify-center text-center gap-2"
          >
            <ShoppingBag className="w-4 h-4 text-[#DD303E] group-hover:text-white transition-colors shrink-0" />
            <span className="leading-snug">{t.visitAzanTracksuits}</span>
          </a>
        </div>

        {/* Clean Scholarly Overview Grid */}
        <div className="w-full text-start pt-8 border-t border-slate-200 dark:border-white/10">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
            <h3 className="text-sm font-bold text-[#10171f] dark:text-white tracking-tight">
              {t.overviewHeading}
            </h3>
            <span className="text-xs text-[#606060] dark:text-[#9a9a9a]">
              {t.atAGlance}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {scholarOverviewPillars.map((pillar, idx) => (
              <div
                key={idx}
                className="p-5 rounded-xl bg-[#f3f4f6] dark:bg-[#191a1f] border border-slate-200/80 dark:border-white/10 hover:border-[#108ce4] dark:hover:border-[#108ce4] hover:shadow-md transition-all duration-200"
              >
                <div className="text-[11px] font-semibold text-[#108ce4] mb-1.5">
                  {pillar.label}
                </div>
                <h4 className="text-sm font-bold text-[#10171f] dark:text-white leading-snug">
                  {pillar.title}
                </h4>
                <div className="text-xs font-medium text-[#235088] dark:text-slate-300 mt-1">
                  {pillar.institution}
                </div>
                <div className="text-xs text-[#606060] dark:text-[#9a9a9a] mt-0.5">
                  {pillar.field}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Subtle Scroll Indicator */}
        <div className="text-center">
          <a
            href="#about"
            className="mt-10 inline-flex flex-col items-center text-[#606060] dark:text-[#9a9a9a] hover:text-[#108ce4] transition-colors"
            aria-label="Scroll to About Me"
          >
            <span className="text-xs font-semibold mb-1">{t.exploreFull}</span>
            <ArrowDown className="w-4 h-4 text-[#108ce4]" />
          </a>
        </div>
      </div>
    </section>
  );
};
