import React, { useState } from 'react';
import {
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  Linkedin,
  Youtube,
  Globe,
  Facebook,
  Instagram,
  Send,
  FileDown,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { useLanguage } from '../context/LanguageContext';
import { TRANSLATIONS } from '../data/translations';

interface ContactSectionProps {
  onOpenResume: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ onOpenResume }) => {
  const { language, isArabic } = useLanguage();
  const t = TRANSLATIONS[language].contact;

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [formSubmitted, setFormSubmitted] = useState(false);
  const [sendMethod, setSendMethod] = useState<'whatsapp' | 'email'>('whatsapp');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.message) return;

    if (sendMethod === 'whatsapp') {
      const text = `Assalam-o-Alaikum Muhammad Bilal Shah,\n\nName: ${formData.name}\nEmail: ${formData.email}\nSubject: ${formData.subject}\n\nMessage: ${formData.message}`;
      const url = `https://wa.me/923101885372?text=${encodeURIComponent(text)}`;
      window.open(url, '_blank');
    } else {
      const mailtoUrl = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
        formData.subject || 'Academic Portfolio Inquiry'
      )}&body=${encodeURIComponent(
        `From: ${formData.name} (${formData.email})\n\n${formData.message}`
      )}`;
      window.location.href = mailtoUrl;
    }

    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 4000);
  };

  const socialLinks = [
    {
      name: 'Google Scholar',
      url: PERSONAL_INFO.googleScholarUrl,
      icon: Globe,
      label: 'Verified Research & Citations',
    },
    {
      name: 'LinkedIn',
      url: PERSONAL_INFO.linkedinUrl,
      icon: Linkedin,
      label: 'Professional Profile',
    },
    {
      name: 'YouTube',
      url: PERSONAL_INFO.youtubeUrl,
      icon: Youtube,
      label: '@KanzulArabi',
    },
    {
      name: 'Facebook',
      url: PERSONAL_INFO.facebookUrl,
      icon: Facebook,
      label: 'Official Page',
    },
    {
      name: 'Instagram',
      url: PERSONAL_INFO.instagramUrl,
      icon: Instagram,
      label: 'Instagram Profile',
    },
    {
      name: 'TikTok',
      url: PERSONAL_INFO.tiktokUrl,
      icon: Globe,
      label: '@kanzul.arabi',
    },
    {
      name: 'Web App',
      url: PERSONAL_INFO.kanzulArabiUrl,
      icon: Globe,
      label: 'kanzul-arabi.ai.studio',
    },
  ];

  return (
    <footer id="contact" className="pt-24 pb-12 relative bg-[#081424] border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#D4AF37] mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{t.kicker}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            {t.heading}
          </h2>
          <div className="mt-2 font-arabic text-lg text-emerald-400">
            {t.arabicSubtitle}
          </div>
          <p className="max-w-xl text-slate-300 text-sm mt-3">
            {t.desc}
          </p>
          <div className="w-16 h-1 bg-[#D4AF37] rounded-full mt-4" />
        </div>

        {/* 2-Column Contact Interface */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-20">
          
          {/* Left Column: Contact Cards & Direct Action */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-8 rounded-2xl bg-[#0B192C] border border-slate-800 shadow-xl space-y-6">
              <div>
                <h3 className="text-lg font-bold text-white">{t.directContact}</h3>
                <p className="text-xs text-slate-400 mt-1">
                  {t.directContactDesc}
                </p>
              </div>

              {/* Phone & WhatsApp Card */}
              <a
                href={PERSONAL_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-4 p-4 rounded-xl bg-[#10243E]/60 hover:bg-[#10243E] border border-slate-800 hover:border-[#D4AF37]/50 transition-colors group"
              >
                <div className="p-3 rounded-lg bg-emerald-950/60 text-emerald-400 border border-emerald-800/40 group-hover:scale-105 transition-transform">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-slate-400">Direct Phone & WhatsApp</div>
                  <div className="text-sm sm:text-base font-bold text-white group-hover:text-[#D4AF37] transition-colors mt-0.5">
                    {PERSONAL_INFO.phoneInternational} ({PERSONAL_INFO.phone})
                  </div>
                  <div className="text-[11px] text-emerald-400 font-medium mt-0.5 flex items-center gap-1">
                    <MessageCircle className="w-3 h-3" />
                    <span>Instant WhatsApp Chat Available</span>
                  </div>
                </div>
              </a>

              {/* Location Card */}
              <div className="flex items-start gap-4 p-4 rounded-xl bg-[#10243E]/60 border border-slate-800">
                <div className="p-3 rounded-lg bg-[#081524] text-[#D4AF37] border border-[#D4AF37]/30">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-slate-400">Permanent Academic Location</div>
                  <div className="text-sm sm:text-base font-bold text-white mt-0.5">
                    {PERSONAL_INFO.location}
                  </div>
                  <div className="text-[11px] text-slate-400 mt-0.5">
                    Available for on-site & hybrid engagements
                  </div>
                </div>
              </div>

              {/* CV Download CTA */}
              <div className="pt-2">
                <button
                  onClick={onOpenResume}
                  className="w-full py-3.5 px-4 text-xs sm:text-sm font-bold text-[#0B192C] bg-[#D4AF37] hover:bg-[#E5C358] rounded-xl transition-all shadow-lg shadow-[#D4AF37]/20 flex items-center justify-center gap-2 group"
                >
                  <FileDown className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform" />
                  <span>Download Curriculum Vitae (CV)</span>
                </button>
              </div>

              {/* Social Channels with Official Icons */}
              <div className="pt-4 border-t border-slate-800">
                <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">
                  Official Channels & Web Presence
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {socialLinks.map((s) => {
                    const Icon = s.icon;
                    return (
                      <a
                        key={s.name}
                        href={s.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2.5 rounded-lg bg-[#10243E]/50 hover:bg-[#10243E] border border-slate-800 hover:border-[#D4AF37]/40 transition-colors flex items-center gap-2 group"
                      >
                        <Icon className="w-4 h-4 text-[#D4AF37] group-hover:scale-110 transition-transform shrink-0" />
                        <span className="text-xs text-slate-300 group-hover:text-white transition-colors truncate">
                          {s.name}
                        </span>
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Clean Contact Form */}
          <div className="lg:col-span-7">
            <div className="p-8 rounded-2xl bg-[#0B192C] border border-slate-800 shadow-xl relative">
              <h3 className="text-lg font-bold text-white mb-2">Send an Academic Message</h3>
              <p className="text-xs text-slate-400 mb-6">
                Fill out this form to connect directly. Your message can be sent via WhatsApp or direct email.
              </p>

              {formSubmitted && (
                <div className="mb-6 p-4 rounded-xl bg-emerald-950/60 border border-emerald-500/60 text-emerald-300 text-xs flex items-center gap-2 animate-in fade-in">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Thank you! Your message has been prepared and dispatched. Muhammad Bilal Shah will respond shortly.</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      Your Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Dr. / Prof. / Mr. Ahmad Khan"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-[#10243E] border border-slate-700/80 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="scholar@university.edu"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-[#10243E] border border-slate-700/80 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Subject / Academic Topic
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Arabic Language Teaching Proposal / Research Collaboration"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-[#10243E] border border-slate-700/80 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Message / Inquiry Details *
                  </label>
                  <textarea
                    rows={5}
                    required
                    placeholder="Please specify details regarding your institution, student level, or academic collaboration..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-[#10243E] border border-slate-700/80 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>

                {/* Send Method Selector */}
                <div className="flex items-center gap-4 text-xs text-slate-300 pt-1">
                  <span className="font-semibold text-slate-400">Dispatch Via:</span>
                  <label className="flex items-center gap-1.5 cursor-pointer">
                    <input
                      type="radio"
                      name="sendMethod"
                      checked={sendMethod === 'whatsapp'}
                      onChange={() => setSendMethod('whatsapp')}
                      className="accent-[#D4AF37]"
                    />
                    <span>WhatsApp (Instant)</span>
                  </label>
                  <label className="flex items-center gap-1.5 cursor-pointer">
                    <input
                      type="radio"
                      name="sendMethod"
                      checked={sendMethod === 'email'}
                      onChange={() => setSendMethod('email')}
                      className="accent-[#D4AF37]"
                    />
                    <span>Direct Email (Mailto)</span>
                  </label>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 px-5 text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-[#0F5132] to-[#198754] hover:from-[#198754] hover:to-[#0F5132] rounded-xl transition-all shadow-md flex items-center justify-center gap-2 mt-2"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Academic Inquiry</span>
                </button>
              </form>
            </div>
          </div>

        </div>

        {/* Footer Sub-Bar (Section 1: Anti-Slop, No fake telemetry tickers) */}
        <div className="pt-8 border-t border-slate-800/80 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <span className="font-bold text-white tracking-wide">MUHAMMAD BILAL SHAH</span>
            <span aria-hidden="true">·</span>
            <span className="font-arabic text-emerald-400">محمد بلال شاہ</span>
            <span aria-hidden="true">·</span>
            <span>M.Phil. Arabic Scholar</span>
          </div>

          <div className="text-center md:text-right text-[11px] text-slate-400">
            © {new Date().getFullYear()} Muhammad Bilal Shah. All academic credentials verified.
          </div>
        </div>

      </div>
    </footer>
  );
};
