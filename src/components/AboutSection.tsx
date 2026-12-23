import React from 'react';
import {
  GraduationCap,
  BookOpen,
  Award,
  Compass,
  FileCheck,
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
    <section
      id="about"
      className="py-20 bg-[#f3f4f6] dark:bg-[#191a1f] border-t border-slate-200/70 dark:border-white/10 transition-colors duration-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered ubaidraza.net Section Header */}
        <div className="flex flex-col items-center text-center mb-14">
          <p className="text-xs font-semibold text-[#108ce4] mb-1.5">
            {t.kicker}
          </p>
          <h2 className="theme-h2">{t.heading}</h2>
          <p className="mt-1.5 font-arabic text-xl text-[#235088] dark:text-[#d4af37]">
            {t.arabicSubtitle}
          </p>
          <div className="w-16 h-[3px] bg-[#108ce4] rounded-full mt-3.5" />
        </div>

        {/* 2-Column Balanced Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Biography Card */}
          <div className="lg:col-span-7">
            <div className="p-7 sm:p-9 rounded-xl bg-white dark:bg-[#141519] shadow-sm border border-slate-200/80 dark:border-white/10">
              <p className="text-xs font-semibold text-[#108ce4] mb-4">
                {t.personalBioTag}
              </p>

              <div className="space-y-4 text-[#444b51] dark:text-slate-300 text-sm sm:text-[15px] leading-relaxed">
                {paragraphs.map((p, idx) => (
                  <p
                    key={idx}
                    className={idx === 0 ? 'text-[#10171f] dark:text-white font-medium' : ''}
                  >
                    {p}
                  </p>
                ))}
              </div>

              {/* Clean Scholarly Quote Block */}
              <div className="mt-8 p-5 rounded-lg bg-[#f3f4f6] dark:bg-[#191a1f] border border-slate-200/80 dark:border-white/10">
                <p
                  className="font-arabic text-lg sm:text-xl text-[#235088] dark:text-[#d4af37] leading-loose text-right mb-1.5"
                  dir="rtl"
                >
                  «تَعَلَّمُوا الْعَرَبِيَّةَ فَإِنَّهَا تُثَبِّتُ الْعَقْلَ وَتَزِيدُ فِي الْمُرُوءَةِ»
                </p>
                <p className="text-xs sm:text-sm text-[#606060] dark:text-[#9a9a9a] italic">
                  {t.quote}
                </p>
              </div>
            </div>
          </div>

          {/* Core Academic Milestones */}
          <div className="lg:col-span-5 space-y-3.5">
            <div className="mb-3">
              <h3 className="text-lg font-bold text-[#10171f] dark:text-white">
                {t.milestonesTitle}
              </h3>
              <p className="text-xs text-[#606060] dark:text-[#9a9a9a] mt-0.5">
                {t.milestonesDesc}
              </p>
            </div>

            {highlightPillars.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-white dark:bg-[#141519] border border-slate-200/80 dark:border-white/10 hover:border-[#108ce4] hover:shadow-md transition-all duration-200"
                >
                  <div className="flex items-start gap-3.5">
                    <div className="p-2.5 rounded-lg bg-[#108ce4]/10 text-[#108ce4] shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-bold text-[#10171f] dark:text-white">
                        {item.title}
                      </h4>
                      <p className="text-xs font-semibold text-[#108ce4] mt-0.5">
                        {item.subtitle}
                      </p>
                      <p className="text-xs text-[#606060] dark:text-[#9a9a9a] mt-1 leading-relaxed">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}

            <div className="p-6 rounded-xl bg-[#235088] dark:bg-[#141519] border border-[#235088] dark:border-white/10 text-center text-white mt-4">
              <div className="text-sm font-bold mb-1">{t.collaborateTitle}</div>
              <p className="text-xs text-slate-200 mb-4 leading-relaxed">
                {t.collaborateDesc}
              </p>
              <a
                href="#contact"
                className="inline-flex items-center justify-center px-5 py-2.5 text-xs font-bold bg-[#108ce4] hover:bg-[#38a6f5] text-white rounded-lg transition-colors"
              >
                {t.collaborateBtn}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
