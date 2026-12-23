import React from 'react';
import {
  GraduationCap,
  BookOpen,
  Award,
  Compass,
  FileCheck,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';
import { ABOUT_ME_TEXT } from '../data/portfolioData';
import { useLanguage } from '../context/LanguageContext';
import { TRANSLATIONS } from '../data/translations';

const ARABIC_BIO_TEXT = `أنا أستاذ ومحاضر للغة العربية، وباحث في الأدب العربي، ومتخصص في الدراسات الإسلامية والعلوم الشرعية، أمتلك خلفية أكاديمية متينة في اللسانيات العربية، والأدب العربي التراثي، والعلوم الإسلامية، وتدريس لغة الضاد. تجمع مسيرتي المهنية بين التحصيل الأكاديمي، والتدريس الصفي، والبحث الأدبي التراثي، والخدمة الدعوية، والمهارات الرقمية الحديثة.

لديّ خبرة واسعة في تدريس اللغة العربية لطلاب «الدرس النظامي» في المؤسسات التعليمية الحكومية والمعاهد الأكاديمية، معلماً ومحاضراً لمادتي النحو والصرف. يرتكز منهجي التعليمي على تنمية كفاءة الطلاب في القراءة العربية الصحيحة، وعلم النحو، وعلم الصرف، والترجمة، والاستيعاب، ومدارسة المتون التراثية الكلاسيكية. وشغفي الأكبر هو جعل تعلم اللغة العربية ميسراً، منهجياً، وفعالاً للطلاب بمختلف مستوياتهم اللغوية.

أكاديمياً، أحمل الشهادة العالمية (M.A) في العلوم العربية والإسلامية من مجلس كنز المدارس باكستان بتقدير ممتاز (A+)، وأواصل حالياً دراسة ماجستير الفلسفة (M.Phil) في اللغة العربية وآدابها (حالياً في الفصل الدراسي الثالث) بجامعة إسلامية بهاولبور (The Islamia University of Bahawalpur). تشمل اهتماماتي البحثية الأدب العربي الكلاسيكي، واللسانيات، والنقد الأدبي، والتحليل البلاغي، والتطور التاريخي للتقاليد الأدبية.

وإلى جانب التدريس والبحث العلمي، لديّ خبرة في الإمامة والخطابة، وقد أتممت عاماً كاملاً من السفر والخدمة الدعوية في شتى أنحاء باكستان مع «دعوت إسلامي»، مما رسخ مهاراتي في التواصل الفعال، والقيادة المجتمعية، والخطابة العامة. كما حصلت على شهادات مهنية معتمدة في المهارات الرقمية والتسويق الإلكتروني من برنامج DigiSkills.pk لدمج التقنية المعاصرة في التعليم الشرعي واللغوي.

أتطلع للإسهام الفاعل في الجامعات، والمؤسسات الأكاديمية، وبرامج تعليم اللغة العربية، والمشاريع البحثية التي تعزز تعليم لغة القرآن والبحث الأدبي الموثق.`;

export const AboutSection: React.FC = () => {
  const { language, isArabic } = useLanguage();
  const t = TRANSLATIONS[language].about;

  const currentBio = isArabic ? ARABIC_BIO_TEXT : ABOUT_ME_TEXT;
  const paragraphs = currentBio.split('\n\n');

  const highlightPillars = isArabic
    ? [
        {
          icon: GraduationCap,
          title: 'باحث ماجستير الفلسفة (M.Phil)',
          subtitle: 'جامعة إسلامية بهاولبور (IUB)',
          detail: 'بحث مستفيض في الأدب العربي التراثي والنقد الأدبي والبلاغة القرآنية (الفصل ۳).',
        },
        {
          icon: Award,
          title: 'الشهادة العالمية في العلوم العربية (A+)',
          subtitle: 'مجلس كنز المدارس باكستان',
          detail: 'إتمام منهاج الدرس النظامي (٨ سنوات) مع أعلى مراتب الشرف والتفوق الأكاديمي.',
        },
        {
          icon: BookOpen,
          title: 'تدريس الدرس النظامي واللسانيات',
          subtitle: 'معلم ومحاضر صفي ورقمي',
          detail: 'إتقان تدريس النحو والصرف والبلاغة والإعراب ومدارسة المتون التراثية المعتمدة.',
        },
        {
          icon: Compass,
          title: 'المسيرة الدعوية والإمامة المجتمعية',
          subtitle: 'سنة كاملة في السفر الدعوي',
          detail: 'خبرة متميزة في الإمامة والخطابة والتوجيه القيمي والمجتمعي مع دعوت إسلامي.',
        },
        {
          icon: FileCheck,
          title: 'شهادات معتمدة في الأدوات الرقمية',
          subtitle: 'DigiSkills.pk (وزارة تكنولوجيا المعلومات)',
          detail: 'تسخير منصات التعليم الإلكتروني والمحتوى الرقمي لنشر علوم اللغة عالمياً.',
        },
      ]
    : [
        {
          icon: GraduationCap,
          title: 'M.Phil. Scholar & Academic Pedigree',
          subtitle: 'The Islamia University of Bahawalpur',
          detail: 'Presently researching classical Arabic literary criticism and rhetorical traditions in 3rd semester.',
        },
        {
          icon: Award,
          title: 'M.A. Arabic & Islamic Studies (A+)',
          subtitle: 'Kanz-ul-Madaris Board Pakistan',
          detail: 'Completed rigorous 8-year Dars-e-Nizami curriculum with highest academic distinction.',
        },
        {
          icon: BookOpen,
          title: 'Dars-e-Nizami & Linguistics Instruction',
          subtitle: 'Classroom & Digital Educator',
          detail: 'Expertise in Nahw, Sarf, Balaghah, classical texts, comprehension, and syntax analysis.',
        },
        {
          icon: Compass,
          title: 'Dawah Journey & Community Leadership',
          subtitle: '1-Year Travel & Imamat Experience',
          detail: 'Strengthened public speaking, community engagement, and spiritual leadership with Dawat-e-Islami.',
        },
        {
          icon: FileCheck,
          title: 'DigiSkills Certified in Digital Tech',
          subtitle: 'Digital Marketing & Digital Literacy',
          detail: 'Bridging traditional Islamic scholarship with modern EdTech tools and digital content outreach.',
        },
      ];

  return (
    <section id="about" className="py-24 relative bg-[#0B192C]">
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
          <div className="w-16 h-1 bg-[#D4AF37] rounded-full mt-4" />
        </div>

        {/* 2-Column Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Biography Text */}
          <div className="lg:col-span-7 space-y-6">
            <div className="p-8 rounded-2xl bg-[#10243E]/60 border border-slate-800 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#D4AF37]/5 rounded-bl-full pointer-events-none" />
              
              <div className="flex items-center gap-2 text-xs text-[#D4AF37] font-semibold uppercase tracking-wider mb-4">
                <span>{t.personalBioTag}</span>
              </div>

              {/* Exact Bio Text with Editorial Typography */}
              <div className="space-y-4 text-slate-300 text-sm sm:text-base leading-relaxed">
                {paragraphs.map((p, idx) => (
                  <p
                    key={idx}
                    className={
                      idx === 0 && !isArabic
                        ? 'text-white font-medium first-letter:text-3xl first-letter:font-bold first-letter:text-[#D4AF37] first-letter:mr-1 first-letter:float-left'
                        : 'text-slate-300'
                    }
                  >
                    {p}
                  </p>
                ))}
              </div>

              {/* Scholarly Creed Quote Banner */}
              <div className="mt-8 pt-6 border-t border-slate-700/60 bg-gradient-to-r from-[#0F5132]/20 to-transparent p-4 rounded-xl border-l-2 border-l-[#D4AF37]">
                <p className="font-arabic text-base sm:text-lg text-emerald-300 leading-loose mb-1 text-right" dir="rtl">
                  «تَعَلَّمُوا الْعَرَبِيَّةَ فَإِنَّهَا تُثَبِّتُ الْعَقْلَ وَتَزِيدُ فِي الْمُرُوءَةِ»
                </p>
                <p className="text-xs text-slate-400 italic">
                  {t.quote}
                </p>
              </div>
            </div>
          </div>

          {/* Key Milestones */}
          <div className="lg:col-span-5 space-y-4">
            <div className="mb-2">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <span>{t.milestonesTitle}</span>
              </h3>
              <p className="text-xs text-slate-400">
                {t.milestonesDesc}
              </p>
            </div>

            {highlightPillars.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-[#10243E]/40 hover:bg-[#10243E]/80 border border-slate-800 hover:border-[#D4AF37]/50 transition-all duration-200 group"
                >
                  <div className="flex items-start gap-3.5">
                    <div className="p-2.5 rounded-lg bg-[#0F5132]/30 text-[#D4AF37] border border-[#0F5132]/60 group-hover:bg-[#0F5132]/60 transition-colors shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-semibold text-white group-hover:text-[#D4AF37] transition-colors">
                        {item.title}
                      </h4>
                      <p className="text-xs font-medium text-emerald-400 mt-0.5">
                        {item.subtitle}
                      </p>
                      <p className="text-xs text-slate-400 mt-1 leading-normal">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Quick Action Box */}
            <div className="p-5 rounded-xl bg-gradient-to-br from-[#0F5132]/40 to-[#0B192C] border border-[#D4AF37]/30 text-center">
              <div className="text-xs font-bold text-[#D4AF37] uppercase tracking-wider mb-1">
                {t.collaborateTitle}
              </div>
              <p className="text-xs text-slate-300 mb-3">
                {t.collaborateDesc}
              </p>
              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#0B192C] bg-[#D4AF37] hover:bg-[#E5C358] rounded-lg transition-colors"
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                {t.collaborateBtn}
              </a>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
