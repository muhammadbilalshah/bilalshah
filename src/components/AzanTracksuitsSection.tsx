import React from 'react';
import {
  ExternalLink,
  Facebook,
  Youtube,
  Instagram,
  Globe,
  MessageCircle,
  Sparkles,
  ArrowUpRight,
  Layers,
  ShieldCheck,
  ShoppingBag,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { useLanguage } from '../context/LanguageContext';
import { TRANSLATIONS } from '../data/translations';

const TikTokIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.29 0 .58.04.86.11V9.4a6.33 6.33 0 0 0-.86-.06A6.34 6.34 0 0 0 3 15.68a6.34 6.34 0 0 0 10.82 4.47 6.28 6.28 0 0 0 1.86-4.48V8.71a8.21 8.21 0 0 0 4.91 1.62v-3.48a4.85 4.85 0 0 1-1-.16Z" />
  </svg>
);

const COLLECTION_ACCENTS = [
  'from-[#0F2442] to-[#081424] border-blue-500/30',
  'from-[#0B3B24] to-[#081424] border-emerald-500/30',
  'from-[#1E242B] to-[#081424] border-[#D4AF37]/30',
];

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
      iconWrap: 'bg-[#1877F2]/15 text-[#3B82F6] border-[#1877F2]/40 group-hover:bg-[#1877F2] group-hover:text-white',
      hoverBorder: 'hover:border-[#1877F2]/70 hover:shadow-[0_12px_30px_-10px_rgba(24,119,242,0.45)]',
    },
    {
      key: 'youtube',
      name: t.socials.youtube.name,
      sub: t.socials.youtube.sub,
      action: t.socials.youtube.action,
      url: PERSONAL_INFO.youtubeUrl,
      icon: Youtube,
      iconWrap: 'bg-red-600/15 text-red-400 border-red-500/40 group-hover:bg-red-600 group-hover:text-white',
      hoverBorder: 'hover:border-red-500/70 hover:shadow-[0_12px_30px_-10px_rgba(220,38,38,0.45)]',
    },
    {
      key: 'instagram',
      name: t.socials.instagram.name,
      sub: t.socials.instagram.sub,
      action: t.socials.instagram.action,
      url: PERSONAL_INFO.instagramUrl,
      icon: Instagram,
      iconWrap:
        'bg-pink-500/15 text-pink-400 border-pink-500/40 group-hover:bg-gradient-to-tr group-hover:from-[#F58529] group-hover:via-[#DD2A7B] group-hover:to-[#8134AF] group-hover:text-white',
      hoverBorder: 'hover:border-pink-500/70 hover:shadow-[0_12px_30px_-10px_rgba(221,42,123,0.45)]',
    },
    {
      key: 'tiktok',
      name: t.socials.tiktok.name,
      sub: t.socials.tiktok.sub,
      action: t.socials.tiktok.action,
      url: PERSONAL_INFO.tiktokUrl,
      icon: TikTokIcon,
      iconWrap: 'bg-cyan-500/15 text-cyan-300 border-cyan-400/40 group-hover:bg-black group-hover:text-white group-hover:border-cyan-300',
      hoverBorder: 'hover:border-cyan-400/70 hover:shadow-[0_12px_30px_-10px_rgba(6,182,212,0.45)]',
    },
  ];

  return (
    <section
      id="azan-tracksuits"
      className="py-24 relative bg-gradient-to-b from-[#07111F] via-[#0B192C] to-[#081424] border-t border-[#D4AF37]/25 overflow-hidden"
    >
      {/* Ambient Editorial Lighting */}
      <div className="absolute -top-24 left-1/4 w-96 h-96 bg-[#D4AF37]/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-red-600/10 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-14">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#D4AF37] mb-3">
            <Sparkles className="w-3.5 h-3.5 text-red-400" />
            <span>{t.kicker}</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            {t.heading}
          </h2>
          <p className="mt-2 font-arabic text-xl sm:text-2xl text-[#D4AF37] font-bold">
            {t.arabicSubtitle}
          </p>
          <p className="max-w-2xl text-slate-300 text-sm sm:text-base mt-3 leading-relaxed">
            {t.subheading}
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent rounded-full mt-5" />
        </div>

        {/* Main International Editorial Card */}
        <div className="rounded-3xl bg-gradient-to-br from-[#0F223A]/95 via-[#0B192C] to-[#0A261D]/90 border border-[#D4AF37]/35 shadow-2xl shadow-black/50 overflow-hidden mb-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Editorial Visual Showcase */}
            <div className="lg:col-span-7 relative min-h-[280px] sm:min-h-[380px] bg-[#060E1A] overflow-hidden group">
              <img
                src="/azan-tracksuits.jpg"
                alt="Azan Tracksuits — International Tailored Sportswear Collection"
                className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B192C] via-[#0B192C]/15 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-[#0B192C]/85 pointer-events-none" />

              {/* Clean bottom-left corner brand label */}
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.22em] text-[#D4AF37] font-semibold">
                    {t.badge}
                  </p>
                  <p className="text-sm sm:text-base font-bold text-white tracking-wide mt-0.5">
                    {t.footerNote}
                  </p>
                </div>
                <a
                  href={PERSONAL_INFO.azanTracksuitsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open Azan Tracksuits Store"
                  className="w-11 h-11 rounded-full bg-[#D4AF37] hover:bg-[#F3DC88] text-[#0B192C] flex items-center justify-center shadow-lg transition-transform duration-200 hover:scale-110 shrink-0"
                >
                  <ArrowUpRight className="w-5 h-5" />
                </a>
              </div>
            </div>

            {/* Brand Narrative & Primary CTAs */}
            <div className="lg:col-span-5 p-7 sm:p-10 flex flex-col justify-between gap-7">
              <div className="space-y-5">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-red-600 to-[#D4AF37] p-0.5 shrink-0 shadow-lg">
                    <div className="w-full h-full bg-[#0B192C] rounded-[10px] flex items-center justify-center">
                      <ShoppingBag className="w-5 h-5 text-[#D4AF37]" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-extrabold text-white tracking-tight">
                      Azan Tracksuits
                    </h3>
                    <p className="text-xs text-emerald-300 font-medium tracking-wide">
                      azan-tracksuits.ai.studio
                    </p>
                  </div>
                </div>

                <p className="text-sm sm:text-[15px] text-slate-300 leading-relaxed">
                  {t.desc}
                </p>

                {/* Three International Craft Pillars */}
                <div className="space-y-3.5 pt-2 border-t border-slate-700/60">
                  {t.pillars.map((pillar, idx) => {
                    const Icon = pillarIcons[idx] ?? Globe;
                    return (
                      <div key={pillar.title} className="flex items-start gap-3">
                        <div className="w-8 h-8 rounded-lg bg-[#D4AF37]/10 border border-[#D4AF37]/30 flex items-center justify-center shrink-0 mt-0.5">
                          <Icon className="w-4 h-4 text-[#D4AF37]" />
                        </div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-bold text-white">
                            {pillar.title}
                          </h4>
                          <p className="text-xs text-slate-400 leading-relaxed mt-0.5">
                            {pillar.desc}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row lg:flex-col gap-3 pt-2">
                <a
                  href={PERSONAL_INFO.azanTracksuitsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 px-5 rounded-xl bg-gradient-to-r from-red-600 via-rose-600 to-red-700 hover:from-red-500 hover:to-rose-500 text-white font-extrabold text-xs sm:text-sm shadow-[0_0_20px_rgba(220,38,38,0.45)] hover:shadow-[0_0_28px_rgba(220,38,38,0.75)] transition-all duration-200 hover:-translate-y-0.5 flex items-center justify-center gap-2"
                >
                  <Globe className="w-4 h-4" />
                  <span>{t.visitStore}</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-85" />
                </a>

                <a
                  href={whatsappOrderUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 px-5 rounded-xl bg-[#0B192C]/80 hover:bg-[#0F5132] border border-[#D4AF37]/50 hover:border-[#D4AF37] text-[#F8FAFC] font-bold text-xs sm:text-sm transition-all duration-200 flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-400" />
                  <span>{t.orderWhatsApp}</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Signature Lineup Strip */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-sm sm:text-base font-bold uppercase tracking-[0.14em] text-[#D4AF37]">
              {t.collectionsHeading}
            </h3>
            <a
              href={PERSONAL_INFO.azanTracksuitsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-semibold text-slate-300 hover:text-[#D4AF37] transition-colors flex items-center gap-1"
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
                className={`p-6 rounded-2xl bg-gradient-to-br ${COLLECTION_ACCENTS[idx]} border hover:border-[#D4AF37]/70 transition-all duration-300 hover:-translate-y-1 group block`}
              >
                <div className="flex items-center justify-between mb-4">
                  <span
                    className={`w-6 h-6 rounded-full ${COLLECTION_SWATCHES[idx]} border-2 border-[#D4AF37]/70 shadow-inner`}
                  />
                  <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-[#D4AF37] transition-colors" />
                </div>
                <h4 className="text-base font-bold text-white group-hover:text-[#D4AF37] transition-colors">
                  {item.name}
                </h4>
                <p className="text-xs font-arabic text-emerald-300 mt-0.5 mb-2.5">
                  {item.arabicName}
                </p>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {item.detail}
                </p>
              </a>
            ))}
          </div>
        </div>

        {/* Dedicated Social Channels Row: Facebook, YouTube, Instagram, TikTok */}
        <div className="pt-10 border-t border-slate-800/90">
          <div className="text-center mb-7">
            <h3 className="text-lg sm:text-xl font-bold text-white">
              {t.socialHeading}
            </h3>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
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
                  className={`p-5 rounded-2xl bg-[#0B192C]/90 border border-slate-800 transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between gap-4 group ${channel.hoverBorder}`}
                >
                  <div className="flex items-center justify-between">
                    <div
                      className={`w-12 h-12 rounded-xl border flex items-center justify-center transition-all duration-300 ${channel.iconWrap}`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    <ExternalLink className="w-3.5 h-3.5 text-slate-500 group-hover:text-[#D4AF37] transition-colors" />
                  </div>

                  <div>
                    <h4 className="text-sm sm:text-base font-bold text-white group-hover:text-[#D4AF37] transition-colors">
                      {channel.name}
                    </h4>
                    <p className="text-[11px] sm:text-xs text-slate-400 mt-0.5 leading-snug">
                      {channel.sub}
                    </p>
                  </div>

                  <span className="text-[11px] font-semibold text-slate-300 group-hover:text-white tracking-wide flex items-center gap-1">
                    {channel.action}
                    <ArrowUpRight className="w-3 h-3 opacity-70" />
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
