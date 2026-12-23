import React from 'react';
import {
  Globe,
  Youtube,
  Facebook,
  Instagram,
  ExternalLink,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { useLanguage } from '../context/LanguageContext';
import { TRANSLATIONS } from '../data/translations';

export const KanzulArabiShowcase: React.FC = () => {
  const { language } = useLanguage();
  const t = TRANSLATIONS[language].kanzulArabi;

  const socialInitiatives = [
    {
      name: 'Web Platform & AI Studio',
      arabicName: 'المنصة الرقمية التفاعلية',
      url: PERSONAL_INFO.kanzulArabiUrl,
      icon: Globe,
      description: 'Online learning portal hosting structured lesson notes, grammar paradigms, and interactive Arabic learning modules.',
      actionText: 'Launch Web Platform',
    },
    {
      name: 'YouTube Channel',
      arabicName: 'قناة اليوتيوب التعليمية',
      url: PERSONAL_INFO.youtubeUrl,
      icon: Youtube,
      description: 'Comprehensive video lectures breaking down classical texts, Dars-e-Nizami series, and conversational Arabic.',
      actionText: 'Watch Lectures & Subscribe',
    },
    {
      name: 'Facebook Community Page',
      arabicName: 'صفحة الفيسبوك الرسمية',
      url: PERSONAL_INFO.facebookUrl,
      icon: Facebook,
      description: 'Daily Arabic grammar tips, vocabulary infographics, student Q&A discussions, and academic announcements.',
      actionText: 'Join Facebook Page',
    },
    {
      name: 'Instagram Micro-Learning',
      arabicName: 'حساب الإنستغرام للفوائد اللغوية',
      url: PERSONAL_INFO.instagramUrl,
      icon: Instagram,
      description: 'Bite-sized Arabic vocabulary reels, morphological root puzzles, and classical literary poetry excerpts.',
      actionText: 'Follow on Instagram',
    },
  ];

  return (
    <section
      id="kanzul-arabi"
      className="py-20 bg-white dark:bg-[#141519] border-t border-slate-200/70 dark:border-white/10 transition-colors duration-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center mb-14">
          <p className="text-xs font-semibold text-[#108ce4] mb-1.5">
            {t.kicker}
          </p>
          <h2 className="theme-h2">{t.heading}</h2>
          <p className="mt-1.5 font-arabic text-2xl text-[#235088] dark:text-[#d4af37] font-bold">
            {t.arabicSubtitle}
          </p>
          <p className="max-w-2xl text-[#606060] dark:text-[#9a9a9a] text-sm mt-3 leading-relaxed">
            {t.desc}
          </p>
          <div className="w-16 h-[3px] bg-[#108ce4] rounded-full mt-3.5" />
        </div>

        {/* Clean Feature Banner */}
        <div className="mb-10 p-8 sm:p-10 rounded-2xl bg-[#235088] dark:bg-[#191a1f] border border-[#235088] dark:border-white/10 text-white shadow-md">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <p className="text-xs font-semibold text-[#7cc9ff]">
                {t.badge}
              </p>
              <h3 className="text-2xl sm:text-3xl font-bold leading-snug">
                {t.bannerTitle}
              </h3>
              <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-2xl">
                {t.bannerDesc}
              </p>

              {/* Keep only Subscribe on YouTube button (Explore kanzul-arabi button was previously removed by user) */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href={PERSONAL_INFO.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 text-xs sm:text-sm font-bold text-white bg-[#DD303E] hover:bg-[#c12432] rounded-lg transition-colors shadow-sm inline-flex items-center gap-2"
                >
                  <Youtube className="w-4 h-4" />
                  <span>{t.subscribeYoutube}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col items-center justify-center p-6 bg-white/10 dark:bg-[#141519] rounded-xl border border-white/15 text-center">
              <div className="w-16 h-16 rounded-xl bg-[#108ce4] flex items-center justify-center font-arabic text-3xl font-bold text-white shadow-md mb-3">
                ك
              </div>
              <h4 className="text-lg font-bold font-arabic">كنز العربي</h4>
              <p className="text-xs text-slate-200 mt-1">
                Free open-access digital learning ecosystem for Arabic seekers worldwide.
              </p>
            </div>
          </div>
        </div>

        {/* Multi-Channel Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {socialInitiatives.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="p-6 rounded-xl bg-[#f3f4f6] dark:bg-[#191a1f] border border-slate-200/80 dark:border-white/10 hover:border-[#108ce4] hover:shadow-md transition-all duration-200 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="w-11 h-11 rounded-lg bg-white dark:bg-[#252730] text-[#108ce4] flex items-center justify-center shadow-sm">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="font-arabic text-xs text-[#606060] dark:text-[#9a9a9a]">
                      {item.arabicName}
                    </span>
                  </div>
                  <h4 className="text-base font-bold text-[#10171f] dark:text-white group-hover:text-[#108ce4] transition-colors mb-2">
                    {item.name}
                  </h4>
                  <p className="text-xs text-[#606060] dark:text-[#9a9a9a] leading-relaxed mb-5">
                    {item.description}
                  </p>
                </div>

                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 px-3 text-xs font-semibold text-center text-[#10171f] dark:text-white bg-white dark:bg-[#252730] hover:bg-[#108ce4] hover:text-white border border-slate-200 dark:border-white/10 hover:border-[#108ce4] rounded-lg transition-colors inline-flex items-center justify-center gap-1.5"
                >
                  <span>{item.actionText}</span>
                  <ExternalLink className="w-3 h-3 opacity-70" />
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
