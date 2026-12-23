import React, { useState } from 'react';
import { MessageCircle, Facebook, Youtube, Instagram, X } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

// Custom TikTok SVG icon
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

export const FloatingWhatsApp: React.FC = () => {
  const [showTooltip, setShowTooltip] = useState(true);

  const defaultGreeting = encodeURIComponent(
    'Assalam-o-Alaikum Muhammad Bilal Shah, I am reaching out through your academic portfolio website.'
  );
  const whatsappUrl = `https://wa.me/923101885372?text=${defaultGreeting}`;

  const floatingChannels = [
    {
      name: 'Facebook',
      url: PERSONAL_INFO.facebookUrl,
      icon: Facebook,
      bgColor: 'bg-[#1877F2]',
      hoverGlow: 'hover:shadow-[0_0_15px_rgba(24,119,242,0.8)]',
      tooltip: 'Facebook Page',
      labelColor: 'text-[#1877F2]',
    },
    {
      name: 'YouTube',
      url: PERSONAL_INFO.youtubeUrl,
      icon: Youtube,
      // High-attraction red color requested by user
      bgColor: 'bg-[#DC2626]',
      hoverGlow: 'hover:shadow-[0_0_18px_rgba(220,38,38,0.9)] animate-pulse',
      tooltip: 'YouTube Lectures',
      labelColor: 'text-red-400',
    },
    {
      name: 'Instagram',
      url: PERSONAL_INFO.instagramUrl,
      icon: Instagram,
      bgColor: 'bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF]',
      hoverGlow: 'hover:shadow-[0_0_15px_rgba(221,42,123,0.8)]',
      tooltip: 'Instagram Profile',
      labelColor: 'text-pink-400',
    },
    {
      name: 'TikTok',
      url: PERSONAL_INFO.tiktokUrl,
      icon: TikTokIcon,
      bgColor: 'bg-black border border-cyan-400/60',
      hoverGlow: 'hover:shadow-[0_0_15px_rgba(6,182,212,0.8)]',
      tooltip: 'TikTok @kanzul.arabi',
      labelColor: 'text-cyan-300',
    },
  ];

  return (
    <div className="fixed bottom-6 right-5 z-40 flex flex-col items-end gap-2.5 no-print">
      {/* 4 Social Icons placed directly ABOVE the WhatsApp button */}
      <div className="flex flex-col items-center gap-2">
        {floatingChannels.map((channel) => {
          const Icon = channel.icon;
          return (
            <div key={channel.name} className="relative group/social flex items-center">
              {/* Tooltip on hover */}
              <div className="absolute right-12 opacity-0 group-hover/social:opacity-100 pointer-events-none transition-all duration-200 translate-x-2 group-hover/social:translate-x-0 whitespace-nowrap px-2.5 py-1 rounded-md bg-[#0B192C]/95 border border-slate-700 text-[11px] font-semibold text-white shadow-xl z-50">
                {channel.tooltip}
              </div>

              <a
                href={channel.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit Muhammad Bilal Shah on ${channel.name}`}
                className={`w-11 h-11 rounded-full ${channel.bgColor} text-white flex items-center justify-center shadow-lg transition-all duration-300 hover:scale-115 ${channel.hoverGlow} border border-white/20`}
              >
                <Icon className="w-5 h-5" />
              </a>
            </div>
          );
        })}
      </div>

      {/* Floating Tooltip greeting popup beside WhatsApp */}
      <div className="flex items-center gap-2">
        {showTooltip && (
          <div className="hidden sm:flex items-center gap-2 px-3.5 py-2 bg-[#0B192C] border border-[#D4AF37]/60 rounded-xl shadow-2xl animate-in slide-in-from-right duration-300">
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
            <div className="text-xs text-white">
              <span className="font-semibold text-[#D4AF37]">Connect Directly</span>
              <div className="text-[11px] text-slate-300">WhatsApp & Social Channels</div>
            </div>
            <button
              onClick={() => setShowTooltip(false)}
              className="p-0.5 text-slate-400 hover:text-white ml-1.5"
              aria-label="Dismiss chat tooltip"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {/* WhatsApp Main Floating Action Button */}
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp with Muhammad Bilal Shah"
          className="w-14 h-14 rounded-full bg-gradient-to-tr from-[#0F5132] to-[#25D366] text-white flex items-center justify-center shadow-2xl shadow-emerald-950/70 hover:scale-110 hover:shadow-[0_0_25px_rgba(37,211,102,0.6)] transition-all duration-300 border-2 border-[#D4AF37] group relative"
        >
          <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-500 border border-white"></span>
          </span>
          <MessageCircle className="w-7 h-7 fill-white/20 group-hover:scale-110 transition-transform" />
        </a>
      </div>
    </div>
  );
};
