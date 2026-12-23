import React, { useState } from 'react';
import {
  Phone,
  MapPin,
  MessageCircle,
  Linkedin,
  Youtube,
  Globe,
  Facebook,
  Instagram,
  Send,
  FileDown,
  CheckCircle2,
  Mail,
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
    { name: 'Google Scholar', url: PERSONAL_INFO.googleScholarUrl, icon: Globe },
    { name: 'LinkedIn', url: PERSONAL_INFO.linkedinUrl, icon: Linkedin },
    { name: 'YouTube', url: PERSONAL_INFO.youtubeUrl, icon: Youtube },
    { name: 'Facebook', url: PERSONAL_INFO.facebookUrl, icon: Facebook },
    { name: 'Instagram', url: PERSONAL_INFO.instagramUrl, icon: Instagram },
    { name: 'TikTok', url: PERSONAL_INFO.tiktokUrl, icon: Globe },
  ];

  return (
    <>
      {/* Contact Inquiry Section */}
      <section
        id="contact"
        className="py-20 bg-[#f3f4f6] dark:bg-[#191a1f] border-t border-slate-200/70 dark:border-white/10 transition-colors duration-200"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center text-center mb-14">
            <p className="text-xs font-semibold text-[#108ce4] mb-1.5">
              {t.kicker}
            </p>
            <h2 className="theme-h2">{t.heading}</h2>
            <p className="mt-1.5 font-arabic text-xl text-[#235088] dark:text-[#d4af37]">
              {t.arabicSubtitle}
            </p>
            <p className="max-w-xl text-[#606060] dark:text-[#9a9a9a] text-sm mt-3">
              {t.desc}
            </p>
            <div className="w-16 h-[3px] bg-[#108ce4] rounded-full mt-3.5" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Direct Contact Panel */}
            <div className="lg:col-span-5">
              <div className="p-7 rounded-xl bg-white dark:bg-[#141519] border border-slate-200/80 dark:border-white/10 shadow-sm space-y-5">
                <div>
                  <h3 className="text-lg font-bold text-[#10171f] dark:text-white">
                    {t.directContact}
                  </h3>
                  <p className="text-xs text-[#606060] dark:text-[#9a9a9a] mt-1">
                    {t.directContactDesc}
                  </p>
                </div>

                <a
                  href={PERSONAL_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3.5 p-4 rounded-lg bg-[#f3f4f6] dark:bg-[#191a1f] border border-slate-200/80 dark:border-white/10 hover:border-[#108ce4] transition-colors group"
                >
                  <div className="p-2.5 rounded-lg bg-[#108ce4]/10 text-[#108ce4] shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-[#606060] dark:text-[#9a9a9a] font-medium">
                      {t.phoneWhatsApp}
                    </div>
                    <div className="text-sm font-bold text-[#10171f] dark:text-white group-hover:text-[#108ce4] mt-0.5 tabular-nums">
                      {PERSONAL_INFO.phoneInternational} ({PERSONAL_INFO.phone})
                    </div>
                    <div className="text-[11px] text-emerald-700 dark:text-emerald-400 font-semibold mt-0.5 inline-flex items-center gap-1">
                      <MessageCircle className="w-3 h-3" />
                      <span>{t.instantChat}</span>
                    </div>
                  </div>
                </a>

                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="flex items-start gap-3.5 p-4 rounded-lg bg-[#f3f4f6] dark:bg-[#191a1f] border border-slate-200/80 dark:border-white/10 hover:border-[#108ce4] transition-colors group"
                >
                  <div className="p-2.5 rounded-lg bg-[#108ce4]/10 text-[#108ce4] shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs text-[#606060] dark:text-[#9a9a9a] font-medium">
                      {t.emailAddress}
                    </div>
                    <div className="text-sm font-bold text-[#10171f] dark:text-white group-hover:text-[#108ce4] mt-0.5 truncate">
                      {PERSONAL_INFO.email}
                    </div>
                  </div>
                </a>

                <div className="flex items-start gap-3.5 p-4 rounded-lg bg-[#f3f4f6] dark:bg-[#191a1f] border border-slate-200/80 dark:border-white/10">
                  <div className="p-2.5 rounded-lg bg-[#108ce4]/10 text-[#108ce4] shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-[#606060] dark:text-[#9a9a9a] font-medium">
                      {t.academicLocation}
                    </div>
                    <div className="text-sm font-bold text-[#10171f] dark:text-white mt-0.5">
                      {PERSONAL_INFO.location}
                    </div>
                    <div className="text-[11px] text-[#606060] dark:text-[#9a9a9a] mt-0.5">
                      {t.onSiteHybrid}
                    </div>
                  </div>
                </div>

                <button
                  onClick={onOpenResume}
                  className="w-full py-3 px-4 text-xs sm:text-sm font-bold text-white bg-[#235088] hover:bg-[#0056bd] rounded-lg transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <FileDown className="w-4 h-4" />
                  <span>{t.downloadCV}</span>
                </button>
              </div>
            </div>

            {/* Contact Form Panel */}
            <div className="lg:col-span-7">
              <div className="p-7 sm:p-8 rounded-xl bg-white dark:bg-[#141519] border border-slate-200/80 dark:border-white/10 shadow-sm">
                <h3 className="text-lg font-bold text-[#10171f] dark:text-white mb-1">
                  {t.sendMessage}
                </h3>
                <p className="text-xs text-[#606060] dark:text-[#9a9a9a] mb-6">
                  {t.sendMessageDesc}
                </p>

                {formSubmitted && (
                  <div className="mb-5 p-4 rounded-lg bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-700 text-emerald-800 dark:text-emerald-300 text-xs flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>{t.thankYou}</span>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#10171f] dark:text-slate-200 mb-1">
                        {t.yourName}
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Dr. / Prof. / Mr. Ahmad Khan"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-3.5 py-2.5 bg-[#f3f4f6] dark:bg-[#252730] border border-slate-200 dark:border-white/10 rounded-lg text-xs text-[#10171f] dark:text-white placeholder-slate-400 focus:outline-none focus:border-[#108ce4]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#10171f] dark:text-slate-200 mb-1">
                        {t.emailAddress}
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="scholar@university.edu"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-3.5 py-2.5 bg-[#f3f4f6] dark:bg-[#252730] border border-slate-200 dark:border-white/10 rounded-lg text-xs text-[#10171f] dark:text-white placeholder-slate-400 focus:outline-none focus:border-[#108ce4]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#10171f] dark:text-slate-200 mb-1">
                      {t.subject}
                    </label>
                    <input
                      type="text"
                      placeholder="Arabic Teaching Proposal / Research Collaboration"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-[#f3f4f6] dark:bg-[#252730] border border-slate-200 dark:border-white/10 rounded-lg text-xs text-[#10171f] dark:text-white placeholder-slate-400 focus:outline-none focus:border-[#108ce4]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#10171f] dark:text-slate-200 mb-1">
                      {t.message}
                    </label>
                    <textarea
                      rows={5}
                      required
                      placeholder="Share details regarding your institution, inquiry, or collaboration..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-[#f3f4f6] dark:bg-[#252730] border border-slate-200 dark:border-white/10 rounded-lg text-xs text-[#10171f] dark:text-white placeholder-slate-400 focus:outline-none focus:border-[#108ce4]"
                    />
                  </div>

                  <div className="flex flex-wrap items-center gap-4 text-xs text-[#444b51] dark:text-slate-300 pt-1">
                    <span className="font-semibold text-[#10171f] dark:text-white">{t.dispatchVia}</span>
                    <label className="flex items-center gap-1.5 cursor-pointer">
                      <input
                        type="radio"
                        name="sendMethod"
                        checked={sendMethod === 'whatsapp'}
                        onChange={() => setSendMethod('whatsapp')}
                        className="accent-[#108ce4]"
                      />
                      <span>{t.whatsappOption}</span>
                    </label>
                    <label className="flex items-center gap-1.5 cursor-pointer">
                      <input
                        type="radio"
                        name="sendMethod"
                        checked={sendMethod === 'email'}
                        onChange={() => setSendMethod('email')}
                        className="accent-[#108ce4]"
                      />
                      <span>{t.emailOption}</span>
                    </label>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 px-5 text-xs sm:text-sm font-bold text-white bg-[#108ce4] hover:bg-[#0056bd] rounded-lg transition-colors shadow-sm flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>{t.sendInquiry}</span>
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ubaidraza.net Signature Deep Royal Navy Footer (#235088 light / #000812 dark) */}
      <footer className="bg-[#235088] dark:bg-[#000812] text-white pt-14 pb-8 transition-colors duration-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-10 border-b border-white/20">
            {/* Identity Column */}
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-14 h-14 rounded-lg overflow-hidden border-2 border-white/40 shrink-0 bg-[#141519]">
                  <img
                    src={PERSONAL_INFO.defaultPhotoUrl}
                    alt="Muhammad Bilal Shah"
                    className="w-full h-full object-cover object-[50%_12%] scale-[1.06] rotate-[1.5deg]"
                  />
                </div>
                <div>
                  <h3 className="text-base font-extrabold tracking-tight text-white">
                    {isArabic ? 'محمد بلال شاہ' : 'Muhammad Bilal Shah'}
                  </h3>
                  <p className="font-arabic text-sm text-[#7cc9ff]">
                    محمد بلال شاہ
                  </p>
                </div>
              </div>
              <p className="text-xs text-slate-200 leading-relaxed">
                Arabic Language Instructor, Arabic Literature Researcher, M.Phil. Scholar, and Founder of Kanzul Arabi.
              </p>
            </div>

            {/* Quick Navigation */}
            <div>
              <h4 className="text-sm font-bold text-white mb-4">Quick Links</h4>
              <ul className="space-y-2.5 text-xs text-slate-200">
                <li><a href="#about" className="hover:text-[#7cc9ff] transition-colors">About</a></li>
                <li><a href="#expertise" className="hover:text-[#7cc9ff] transition-colors">Expertise</a></li>
                <li><a href="#experience" className="hover:text-[#7cc9ff] transition-colors">Experience</a></li>
                <li><a href="#education" className="hover:text-[#7cc9ff] transition-colors">Education & Lectures</a></li>
                <li><a href="#certificates" className="hover:text-[#7cc9ff] transition-colors">Certificates</a></li>
              </ul>
            </div>

            {/* Ventures / Websites */}
            <div>
              <h4 className="text-sm font-bold text-white mb-4">Other Websites</h4>
              <ul className="space-y-2.5 text-xs text-slate-200">
                <li>
                  <a
                    href={PERSONAL_INFO.kanzulArabiUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#7cc9ff] transition-colors"
                  >
                    Kanzul Arabi (kanzul-arabi.ai.studio)
                  </a>
                </li>
                <li>
                  <a
                    href={PERSONAL_INFO.azanTracksuitsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#7cc9ff] transition-colors"
                  >
                    Azan Tracksuits (azan-tracksuits.ai.studio)
                  </a>
                </li>
                <li>
                  <a
                    href={PERSONAL_INFO.googleScholarUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#7cc9ff] transition-colors"
                  >
                    Google Scholar Profile
                  </a>
                </li>
              </ul>
            </div>

            {/* Social Links */}
            <div>
              <h4 className="text-sm font-bold text-white mb-4">{t.officialChannels}</h4>
              <div className="flex flex-wrap gap-2">
                {socialLinks.map((s) => {
                  const Icon = s.icon;
                  return (
                    <a
                      key={s.name}
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={s.name}
                      aria-label={s.name}
                      className="w-9 h-9 rounded-lg bg-white/10 hover:bg-[#108ce4] text-white flex items-center justify-center transition-colors"
                    >
                      <Icon className="w-4 h-4" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="pt-6 text-center text-xs text-slate-200">
            © {new Date().getFullYear()} Muhammad Bilal Shah · Faisalabad, Pakistan. All rights reserved.
          </div>
        </div>
      </footer>
    </>
  );
};
