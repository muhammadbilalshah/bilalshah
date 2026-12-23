import React from 'react';
import { Briefcase, Calendar, MapPin, Building2, CheckCircle2 } from 'lucide-react';
import { PROFESSIONAL_EXPERIENCE } from '../data/portfolioData';
import { useLanguage } from '../context/LanguageContext';
import { TRANSLATIONS } from '../data/translations';

export const ExperienceSection: React.FC = () => {
  const { language } = useLanguage();
  const t = TRANSLATIONS[language].experience;

  return (
    <section
      id="experience"
      className="py-20 bg-[#f3f4f6] dark:bg-[#191a1f] border-t border-slate-200/70 dark:border-white/10 transition-colors duration-200"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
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

        {/* Clean Vertical Timeline */}
        <div className="relative pl-6 sm:pl-10 border-l-2 border-[#108ce4]/35 space-y-8 ml-2 sm:ml-4">
          {PROFESSIONAL_EXPERIENCE.map((exp) => {
            const isCurrent = exp.duration.includes('Present');

            return (
              <div key={exp.id} className="relative group">
                <div
                  className={`absolute -left-[33px] sm:-left-[49px] top-6 w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center transition-colors ${
                    isCurrent
                      ? 'bg-[#108ce4] text-white shadow-md'
                      : 'bg-white dark:bg-[#252730] border-2 border-[#108ce4]/40 text-[#108ce4]'
                  }`}
                >
                  <Briefcase className="w-4 h-4" />
                </div>

                <div className="p-6 sm:p-8 rounded-xl bg-white dark:bg-[#141519] border border-slate-200/80 dark:border-white/10 hover:border-[#108ce4] hover:shadow-md transition-all duration-200">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3 text-xs">
                    <div className="flex flex-wrap items-center gap-2 text-[#606060] dark:text-[#9a9a9a]">
                      <span className="inline-flex items-center gap-1 font-semibold text-[#108ce4]">
                        <Calendar className="w-3.5 h-3.5" />
                        {exp.duration}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5" />
                        {exp.location}
                      </span>
                    </div>
                    <span className="font-semibold text-[#235088] dark:text-[#d4af37]">
                      {exp.employmentType}
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-[#10171f] dark:text-white group-hover:text-[#108ce4] transition-colors mb-1">
                    {exp.role}
                  </h3>
                  <div className="flex items-center gap-1.5 text-sm font-semibold text-[#235088] dark:text-slate-300 mb-4">
                    <Building2 className="w-4 h-4 text-[#108ce4]" />
                    <span>{exp.organization}</span>
                  </div>

                  <p className="text-sm text-[#444b51] dark:text-slate-300 leading-relaxed mb-5">
                    {exp.details}
                  </p>

                  <div className="pt-4 border-t border-slate-200/80 dark:border-white/10">
                    <div className="text-xs font-bold text-[#10171f] dark:text-white mb-2.5">
                      {t.coreCompetencies}
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {exp.focusAreas.map((focus, fIdx) => (
                        <div key={fIdx} className="flex items-center gap-2 text-xs text-[#444b51] dark:text-slate-300">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#108ce4] shrink-0" />
                          <span>{focus}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
