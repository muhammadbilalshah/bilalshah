import React from 'react';
import {
  ExternalLink,
  Facebook,
  Youtube,
  Instagram,
  Globe,
  MessageCircle,
  ArrowUpRight,
  Layers,
  ShieldCheck,
  ShoppingBag,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { useLanguage } from '../context/LanguageContext';
import { TRANSLATIONS } from '../data/translations';

const TikTokIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.29 0 .58.04.86.11V9.4a6.33 6.33 0 0 0-.86-.06A6.34 6.34 0 0 0 3 15.68a6.34 6.34 0 0 0 10.82 4.47 6.28 6.28 0 0 0 1.86-4.48V8.71a8.21 8.21 0 0 0 4.91 1.62v-3.48a4.85 4.85 0 0 1-1-.16Z" />
  </svg>
);

const COLLECTION_SWATCHES = ['bg-[#162D50]', 'bg-[#0F5132]', 'bg-[#1D2228]'];

export const AzanTracksuitsSection: React.FC = () => {
  const { language, isArabic } = useLanguage();
  const t = TRANSLATIONS[language].azanTracksuits;

  const whatsappOrderUrl = `https://wa.me/923101885372?text=${encodeURIComponent(
    isArabic
      ? 'السلام عليكم، أود الاستفسار عن تشكيلة وطلبات Azan Tracksuits (https://azan-tracksuits.ai.studio).'
      : 'Assalam-o-Alaikum, I would like to inquire about Azan Tracksuits collections and orders (https://azan-tracksuits.ai.studio).'
  )}`;

  const pillarIcons = [Globe, Layers, ShieldCheck];

  const socialChannels = [
    {
      key: 'facebook',
      name: t.socials.facebook.name,
      sub: t.socials.facebook.sub,
      action: t.socials.facebook.action,
      url: PERSONAL_INFO.facebookUrl,
      icon: Facebook,
      iconWrap: 'bg-[#1877F2]/10 text-[#1877F2] group-hover:bg-[#1877F2] group-hover:text-white',
    },
    {
      key: 'youtube',
      name: t.socials.youtube.name,
      sub: t.socials.youtube.sub,
      action: t.socials.youtube.action,
      url: PERSONAL_INFO.youtubeUrl,
      icon: Youtube,
      iconWrap: 'bg-[#DD303E]/10 text-[#DD303E] group-hover:bg-[#DD303E] group-hover:text-white',
    },
    {
      key: 'instagram',
      name: t.socials.instagram.name,
      sub: t.socials.instagram.sub,
      action: t.socials.instagram.action,
      url: PERSONAL_INFO.instagramUrl,
      icon: Instagram,
      iconWrap: 'bg-pink-500/10 text-pink-600 dark:text-pink-400 group-hover:bg-gradient-to-tr group-hover:from-[#F58529] group-hover:via-[#DD2A7B] group-hover:to-[#8134AF] group-hover:text-white',
    },
    {
      key: 'tiktok',
      name: t.socials.tiktok.name,
      sub: t.socials.tiktok.sub,
      action: t.socials.tiktok.action,
      url: PERSONAL_INFO.tiktokUrl,
      icon: TikTokIcon,
      iconWrap: 'bg-slate-900/10 dark:bg-white/10 text-[#10171f] dark:text-white group-hover:bg-black group-hover:text-white',
    },
  ];

  return (
    <section
      id="azan-tracksuits"
      className="py-20 bg-[#f3f4f6] dark:bg-[#191a1f] border-t border-slate-200/70 dark:border-white/10 transition-colors duration-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center mb-14">
          <p className="text-xs font-semibold text-[#DD303E] mb-1.5">
            {t.kicker}
          </p>
          <h2 className="theme-h2">{t.heading}</h2>
          <p className="mt-1.5 font-arabic text-xl text-[#235088] dark:text-[#d4af37] font-bold">
            {t.arabicSubtitle}
          </p>
          <p className="max-w-2xl text-[#606060] dark:text-[#9a9a9a] text-sm mt-3 leading-relaxed">
            {t.subheading}
          </p>
          <div className="w-16 h-[3px] bg-[#DD303E] rounded-full mt-3.5" />
        </div>

        {/* Clean International Split Showcase */}
        <div className="rounded-2xl bg-white dark:bg-[#141519] border border-slate-200 dark:border-white/10 shadow-md overflow-hidden mb-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-7 relative min-h-[280px] sm:min-h-[380px] bg-[#0B192C] overflow-hidden group">
              <img
                src="/azan-tracksuits.jpg"
                alt="Azan Tracksuits — International Tailored Sportswear Collection"
                className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent pointer-events-none" />

              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.2em] text-[#f3dc88] font-semibold">
                    {t.badge}
                  </p>
                  <p className="text-sm sm:text-base font-bold text-white mt-0.5">
                    {t.footerNote}
                  </p>
                </div>
                <a
                  href={PERSONAL_INFO.azanTracksuitsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open Azan Tracksuits Store"
                  className="w-11 h-11 rounded-full bg-[#DD303E] hover:bg-[#c12432] text-white flex items-center justify-center shadow-lg transition-transform duration-200 hover:scale-110 shrink-0"
                >
                  <ArrowUpRight className="w-5 h-5" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 p-7 sm:p-9 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-lg bg-[#DD303E] text-white flex items-center justify-center shrink-0">
                    <ShoppingBag className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-xl font-extrabold text-[#10171f] dark:text-white tracking-tight">
                      Azan Tracksuits
                    </h3>
                    <p className="text-xs text-[#108ce4] font-semibold">
                      azan-tracksuits.ai.studio
                    </p>
                  </div>
                </div>

                <p className="text-sm text-[#444b51] dark:text-slate-300 leading-relaxed">
                  {t.desc}
                </p>

                <div className="space-y-3 pt-3 border-t border-slate-200/80 dark:border-white/10">
                  {t.pillars.map((pillar, idx) => {
                    const Icon = pillarIcons[idx] ?? Globe;
                    return (
                      <div key={pillar.title} className="flex items-start gap-3">
                        <div className="w-8 h-8 rounded-lg bg-[#108ce4]/10 text-[#108ce4] flex items-center justify-center shrink-0 mt-0.5">
                          <Icon className="w-4 h-4" />
                        </div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-bold text-[#10171f] dark:text-white">
                            {pillar.title}
                          </h4>
                          <p className="text-xs text-[#606060] dark:text-[#9a9a9a] leading-relaxed mt-0.5">
                            {pillar.desc}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-col gap-2.5 pt-2">
                <a
                  href={PERSONAL_INFO.azanTracksuitsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 px-5 rounded-lg bg-[#DD303E] hover:bg-[#c12432] text-white font-bold text-xs sm:text-sm shadow-sm transition-colors flex items-center justify-center gap-2"
                >
                  <Globe className="w-4 h-4" />
                  <span>{t.visitStore}</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-85" />
                </a>

                <a
                  href={whatsappOrderUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 px-5 rounded-lg bg-[#235088] hover:bg-[#0056bd] text-white font-bold text-xs sm:text-sm transition-colors flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{t.orderWhatsApp}</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Signature Lineup */}
        <div className="mb-10">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm sm:text-base font-bold text-[#10171f] dark:text-white">
              {t.collectionsHeading}
            </h3>
            <a
              href={PERSONAL_INFO.azanTracksuitsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-semibold text-[#108ce4] hover:underline inline-flex items-center gap-1"
            >
              <span>azan-tracksuits.ai.studio</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {t.collections.map((item, idx) => (
              <a
                key={item.name}
                href={PERSONAL_INFO.azanTracksuitsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-6 rounded-xl bg-white dark:bg-[#141519] border border-slate-200/80 dark:border-white/10 hover:border-[#108ce4] hover:shadow-md transition-all duration-200 group block"
              >
                <div className="flex items-center justify-between mb-3.5">
                  <span className={`w-6 h-6 rounded-full ${COLLECTION_SWATCHES[idx]} border-2 border-slate-300 dark:border-white/25`} />
                  <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-[#108ce4] transition-colors" />
                </div>
                <h4 className="text-base font-bold text-[#10171f] dark:text-white group-hover:text-[#108ce4] transition-colors">
                  {item.name}
                </h4>
                <p className="text-xs font-arabic text-[#235088] dark:text-[#d4af37] mt-0.5 mb-2">
                  {item.arabicName}
                </p>
                <p className="text-xs text-[#606060] dark:text-[#9a9a9a] leading-relaxed">
                  {item.detail}
                </p>
              </a>
            ))}
          </div>
        </div>

        {/* Dedicated Social Channels Row: Facebook, YouTube, Instagram, TikTok */}
        <div className="pt-8 border-t border-slate-200 dark:border-white/10">
          <div className="text-center mb-6">
            <h3 className="text-lg font-bold text-[#10171f] dark:text-white">
              {t.socialHeading}
            </h3>
            <p className="text-xs sm:text-sm text-[#606060] dark:text-[#9a9a9a] mt-1">
              {t.socialSubheading}
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {socialChannels.map((channel) => {
              const Icon = channel.icon;
              return (
                <a
                  key={channel.key}
                  href={channel.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-5 rounded-xl bg-white dark:bg-[#141519] border border-slate-200/80 dark:border-white/10 hover:border-[#108ce4] hover:shadow-md transition-all duration-200 flex flex-col justify-between gap-3.5 group"
                >
                  <div className="flex items-center justify-between">
                    <div className={`w-11 h-11 rounded-lg flex items-center justify-center transition-all duration-200 ${channel.iconWrap}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#108ce4] transition-colors" />
                  </div>
                  <div>
                    <h4 className="text-sm sm:text-base font-bold text-[#10171f] dark:text-white group-hover:text-[#108ce4] transition-colors">
                      {channel.name}
                    </h4>
                    <p className="text-[11px] sm:text-xs text-[#606060] dark:text-[#9a9a9a] mt-0.5 leading-snug">
                      {channel.sub}
                    </p>
                  </div>
                  <span className="text-[11px] font-semibold text-[#108ce4] inline-flex items-center gap-1">
                    {channel.action}
                    <ArrowUpRight className="w-3 h-3" />
                  </span>
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
