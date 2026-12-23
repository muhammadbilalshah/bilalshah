import React from 'react';
import {
  Globe,
  Youtube,
  Facebook,
  Instagram,
  Sparkles,
  ExternalLink,
  BookOpen,
  Play,
  Share2,
  Users,
  Compass,
  Laptop,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { useLanguage } from '../context/LanguageContext';
import { TRANSLATIONS } from '../data/translations';

export const KanzulArabiShowcase: React.FC = () => {
  const { language, isArabic } = useLanguage();
  const t = TRANSLATIONS[language].kanzulArabi;
  const socialInitiatives = [
    {
      name: 'Web Platform & AI Studio',
      arabicName: 'المنصة الرقمية التفاعلية',
      url: PERSONAL_INFO.kanzulArabiUrl,
      icon: Globe,
      color: 'from-blue-600 to-indigo-800',
      description: 'Online learning portal hosting structured lesson notes, grammar paradigms, and interactive Arabic learning modules.',
      actionText: 'Launch Web Platform',
    },
    {
      name: 'YouTube Channel',
      arabicName: 'قناة اليوتيوب التعليمية',
      url: PERSONAL_INFO.youtubeUrl,
      icon: Youtube,
      color: 'from-red-600 to-rose-800',
      description: 'Comprehensive video lectures breaking down classical texts, Dars-e-Nizami series, and conversational Arabic.',
      actionText: 'Watch Lectures & Subscribe',
    },
    {
      name: 'Facebook Community Page',
      arabicName: 'صفحة الفيسبوك الرسمية',
      url: PERSONAL_INFO.facebookUrl,
      icon: Facebook,
      color: 'from-blue-700 to-blue-900',
      description: 'Daily Arabic grammar tips, vocabulary infographics, student Q&A discussions, and academic announcements.',
      actionText: 'Join Facebook Page',
    },
    {
      name: 'Instagram Micro-Learning',
      arabicName: 'حساب الإنستغرام للفوائد اللغوية',
      url: PERSONAL_INFO.instagramUrl,
      icon: Instagram,
      color: 'from-pink-600 to-purple-800',
      description: 'Bite-sized Arabic vocabulary reels, morphological root puzzles, and classical literary poetry excerpts.',
      actionText: 'Follow on Instagram',
    },
    {
      name: 'TikTok Video Insights',
      arabicName: 'تيك توك للدروس السريعة',
      url: PERSONAL_INFO.tiktokUrl,
      icon: Globe,
      color: 'from-black to-slate-900',
      description: 'Short-form Arabic lessons, pronunciation guides, and quick grammar tips for digital learners.',
      actionText: 'Follow on TikTok',
    },
  ];

  return (
    <section id="kanzul-arabi" className="py-24 relative bg-[#081424] border-t border-slate-800/80 overflow-hidden">
      {/* Decorative Islamic Background Ornaments */}
      <div className="absolute top-1/2 -left-20 w-80 h-80 bg-[#0F5132]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 -right-20 w-80 h-80 bg-[#D4AF37]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#D4AF37] mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{t.kicker}</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            {t.heading}
          </h2>
          <div className="mt-2 font-arabic text-2xl sm:text-3xl text-emerald-400 font-bold">
            {t.arabicSubtitle}
          </div>
          <p className="max-w-2xl text-slate-300 text-sm sm:text-base mt-4 leading-relaxed">
            {t.desc}
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent rounded-full mt-4" />
        </div>

        {/* Feature Banner Card */}
        <div className="mb-14 p-8 sm:p-10 rounded-3xl bg-gradient-to-r from-[#0B192C] via-[#10243E] to-[#0A3622] border border-[#D4AF37]/40 shadow-2xl relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#0F5132]/60 border border-emerald-400/30 rounded-full text-xs font-semibold text-emerald-300">
                <Laptop className="w-3.5 h-3.5" />
                <span>{t.badge}</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-white">
                {t.bannerTitle}
              </h3>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
                {t.bannerDesc}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href={PERSONAL_INFO.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 text-xs sm:text-sm font-bold text-white bg-red-600 hover:bg-red-500 rounded-xl transition-all shadow-lg shadow-red-900/30 flex items-center gap-2"
                >
                  <Youtube className="w-4 h-4 fill-white" />
                  <span>{t.subscribeYoutube}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col items-center justify-center p-6 bg-[#0B192C]/80 rounded-2xl border border-slate-700/80 text-center">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-[#0F5132] to-[#D4AF37] p-0.5 shadow-xl mb-4">
                <div className="w-full h-full bg-[#0B192C] rounded-[14px] flex items-center justify-center font-arabic text-2xl font-bold text-[#D4AF37]">
                  ك
                </div>
              </div>
              <h4 className="text-base font-bold text-white font-arabic">كنز العربي</h4>
              <p className="text-xs text-slate-400 mt-1">Free open-access digital learning ecosystem for Arabic seekers worldwide.</p>
              <div className="mt-4 pt-4 border-t border-slate-800 w-full flex items-center justify-around text-xs text-slate-300">
                <div className="text-center">
                  <div className="font-bold text-[#D4AF37]">Video Lectures</div>
                  <div className="text-[10px] text-slate-400">Regular Uploads</div>
                </div>
                <div className="w-px h-6 bg-slate-800" />
                <div className="text-center">
                  <div className="font-bold text-emerald-400">Dars-e-Nizami</div>
                  <div className="text-[10px] text-slate-400">Full Curriculum</div>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* 4 Multi-Channel Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {socialInitiatives.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-[#0B192C] border border-slate-800 hover:border-[#D4AF37]/50 transition-all duration-300 shadow-xl flex flex-col justify-between group hover:-translate-y-1"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-slate-800/80 border border-slate-700 flex items-center justify-center text-white group-hover:scale-110 group-hover:border-[#D4AF37] transition-all">
                      <Icon className="w-6 h-6 text-[#D4AF37]" />
                    </div>
                    <span className="font-arabic text-xs text-slate-400">
                      {item.arabicName}
                    </span>
                  </div>

                  <h4 className="text-base font-bold text-white group-hover:text-[#D4AF37] transition-colors mb-2">
                    {item.name}
                  </h4>

                  <p className="text-xs text-slate-300 leading-relaxed mb-6">
                    {item.description}
                  </p>
                </div>

                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 px-3 text-xs font-semibold text-center text-slate-200 hover:text-white bg-[#10243E] hover:bg-[#1A365D] border border-slate-700/80 rounded-xl transition-colors flex items-center justify-center gap-1.5"
                >
                  <span>{item.actionText}</span>
                  <ExternalLink className="w-3 h-3 opacity-60" />
                </a>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
