import React, { useState } from 'react';
import { Globe2, Check, Copy } from 'lucide-react';
import { LANGUAGES_DATA, CORE_SKILLS } from '../data/portfolioData';
import { useLanguage } from '../context/LanguageContext';
import { TRANSLATIONS } from '../data/translations';

export const LanguagesSkillsSection: React.FC = () => {
  const { language, isArabic } = useLanguage();
  const t = TRANSLATIONS[language].languages;
  const [copiedSkill, setCopiedSkill] = useState<string | null>(null);

  const handleCopySkill = (skill: string) => {
    navigator.clipboard.writeText(skill);
    setCopiedSkill(skill);
    setTimeout(() => setCopiedSkill(null), 2000);
  };

  return (
    <section className="py-20 bg-white dark:bg-[#141519] border-t border-slate-200/70 dark:border-white/10 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center mb-14">
          <p className="text-xs font-semibold text-[#108ce4] mb-1.5">
            {t.kicker}
          </p>
          <h2 className="theme-h2">{t.heading}</h2>
          <p className="mt-1.5 font-arabic text-xl text-[#235088] dark:text-[#d4af37]">
            {t.arabicSubtitle}
          </p>
          <p className="max-w-2xl text-[#606060] dark:text-[#9a9a9a] text-sm mt-3">
            {t.desc}
          </p>
          <div className="w-16 h-[3px] bg-[#108ce4] rounded-full mt-3.5" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Languages Column */}
          <div className="lg:col-span-6">
            <div className="p-7 rounded-xl bg-[#f3f4f6] dark:bg-[#191a1f] border border-slate-200/80 dark:border-white/10 shadow-sm">
              <div className="flex items-center gap-2 text-xs font-bold text-[#108ce4] mb-6">
                <Globe2 className="w-4 h-4" />
                <span>{t.multilingualFluency}</span>
              </div>

              <div className="space-y-6">
                {LANGUAGES_DATA.map((lang) => (
                  <div key={lang.name} className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="text-base font-bold text-[#10171f] dark:text-white">
                          {lang.name}
                        </span>
                        <span className="font-arabic text-sm text-[#235088] dark:text-[#d4af37]">
                          ({lang.nativeName})
                        </span>
                      </div>
                      <span className="text-xs font-semibold text-[#108ce4]">
                        {lang.proficiency}
                      </span>
                    </div>

                    <div className="w-full h-2 bg-slate-200 dark:bg-[#252730] rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#108ce4] rounded-full transition-all duration-700"
                        style={{ width: `${lang.percentage}%` }}
                      />
                    </div>

                    <p className="text-xs text-[#606060] dark:text-[#9a9a9a] leading-relaxed">
                      {lang.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Skills Column */}
          <div className="lg:col-span-6">
            <div className="p-7 rounded-xl bg-[#f3f4f6] dark:bg-[#191a1f] border border-slate-200/80 dark:border-white/10 shadow-sm">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold text-[#108ce4]">
                  {t.coreCompetencyMatrix}
                </span>
                <span className="text-[11px] text-[#606060] dark:text-[#9a9a9a]">
                  {t.clickToCopy}
                </span>
              </div>

              <p className="text-xs text-[#606060] dark:text-[#9a9a9a] leading-relaxed mb-5">
                Specific academic and technological competencies acquired through intensive Dars-e-Nizami scholarship, university postgraduate study, and professional educator roles.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {CORE_SKILLS.map((skill) => {
                  const isCopied = copiedSkill === skill;
                  return (
                    <button
                      key={skill}
                      onClick={() => handleCopySkill(skill)}
                      className="p-3 rounded-lg bg-white dark:bg-[#141519] border border-slate-200/80 dark:border-white/10 hover:border-[#108ce4] text-start transition-colors flex items-center justify-between gap-2 group cursor-pointer"
                    >
                      <span className="text-xs font-semibold text-[#10171f] dark:text-slate-200 group-hover:text-[#108ce4] transition-colors">
                        {skill}
                      </span>
                      <span className="text-slate-400 shrink-0">
                        {isCopied ? (
                          <Check className="w-3.5 h-3.5 text-emerald-600" />
                        ) : (
                          <Copy className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                        )}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-7 pt-5 border-t border-slate-200/80 dark:border-white/10 flex items-center justify-between text-xs text-[#606060] dark:text-[#9a9a9a]">
                <span className="font-medium text-[#10171f] dark:text-slate-200">
                  {t.academicSummary}
                </span>
                <span className="text-[#108ce4] font-semibold">
                  {isArabic ? 'فيصل آباد، باكستان' : 'Faisalabad, Pakistan'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
