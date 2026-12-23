import React, { useState } from 'react';
import { Globe2, Sparkles, Check, Copy } from 'lucide-react';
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
    <section className="py-24 relative bg-[#0B192C]">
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
          <p className="max-w-2xl text-slate-400 text-sm mt-3">
            {t.desc}
          </p>
          <div className="w-16 h-1 bg-[#D4AF37] rounded-full mt-4" />
        </div>

        {/* 2-Column Split: Languages on Left, Core Skills on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: 4 Languages with Interactive Progress Bars */}
          <div className="lg:col-span-6 space-y-6">
            <div className="p-8 rounded-2xl bg-[#10243E]/50 border border-slate-800 shadow-xl">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#D4AF37] uppercase tracking-wider mb-6">
                <Globe2 className="w-4 h-4 text-[#D4AF37]" />
                <span>{t.multilingualFluency}</span>
              </div>

              <div className="space-y-6">
                {LANGUAGES_DATA.map((lang) => (
                  <div key={lang.name} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-base font-bold text-white">{lang.name}</span>
                        <span className="font-arabic text-sm text-emerald-400">({lang.nativeName})</span>
                      </div>
                      <span className="text-xs font-medium text-[#D4AF37]">
                        {lang.proficiency}
                      </span>
                    </div>

                    {/* Progress Track */}
                    <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden p-0.5">
                      <div
                        className="h-full bg-gradient-to-r from-[#0F5132] via-[#D4AF37] to-[#E5C358] rounded-full transition-all duration-1000"
                        style={{ width: `${lang.percentage}%` }}
                      />
                    </div>

                    <p className="text-xs text-slate-400 leading-normal">
                      {lang.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Core Skills Tags (Disciplined unboxed typography + interactive copy) */}
          <div className="lg:col-span-6 space-y-6">
            <div className="p-8 rounded-2xl bg-[#10243E]/50 border border-slate-800 shadow-xl">
              <div className="flex items-center justify-between mb-4">
                <div className="text-xs font-semibold text-[#D4AF37] uppercase tracking-wider">
                  {t.coreCompetencyMatrix}
                </div>
                <span className="text-[11px] text-slate-400">{t.clickToCopy}</span>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed mb-6">
                Specific academic and technological competencies acquired through intensive Dars-e-Nizami scholarship, university postgraduate study, and professional educator roles.
              </p>

              {/* Zero-Pill Discipline: Rendered as clean, unboxed text blocks with subtle hover states */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {CORE_SKILLS.map((skill) => {
                  const isCopied = copiedSkill === skill;
                  return (
                    <button
                      key={skill}
                      onClick={() => handleCopySkill(skill)}
                      className="p-3 rounded-xl bg-[#081524] border border-slate-800 hover:border-[#D4AF37]/50 text-left transition-all duration-200 flex items-center justify-between group"
                    >
                      <span className="text-xs font-medium text-slate-200 group-hover:text-[#D4AF37] transition-colors">
                        {skill}
                      </span>
                      <span className="text-slate-500 group-hover:text-slate-300 transition-colors">
                        {isCopied ? (
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                        ) : (
                          <Copy className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                        )}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Academic Highlights Summary */}
              <div className="mt-8 pt-6 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  <span>{t.academicSummary}</span>
                </div>
                <span className="text-[#D4AF37] font-medium">{isArabic ? 'فيصل آباد، باكستان' : 'Faisalabad, Pakistan'}</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
