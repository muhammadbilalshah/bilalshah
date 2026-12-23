import React from 'react';
import { Briefcase, Calendar, MapPin, Sparkles, Building2, CheckCircle2 } from 'lucide-react';
import { PROFESSIONAL_EXPERIENCE } from '../data/portfolioData';
import { useLanguage } from '../context/LanguageContext';
import { TRANSLATIONS } from '../data/translations';

export const ExperienceSection: React.FC = () => {
  const { language, isArabic } = useLanguage();
  const t = TRANSLATIONS[language].experience;

  return (
    <section id="experience" className="py-24 relative bg-[#0B192C]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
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

        {/* Vertical Timeline */}
        <div className="relative pl-6 sm:pl-8 border-l-2 border-[#D4AF37]/30 space-y-12 ml-2 sm:ml-4">
          {PROFESSIONAL_EXPERIENCE.map((exp, idx) => {
            const isCurrent = exp.duration.includes('Present');

            return (
              <div key={exp.id} className="relative group">
                {/* Timeline Node Icon */}
                <div
                  className={`absolute -left-[31px] sm:-left-[39px] top-1.5 w-7 h-7 sm:w-9 sm:h-9 rounded-full flex items-center justify-center transition-all duration-300 ${
                    isCurrent
                      ? 'bg-[#0F5132] border-2 border-[#D4AF37] text-[#D4AF37] shadow-lg shadow-[#0F5132]/50 scale-110'
                      : 'bg-[#10243E] border-2 border-slate-700 text-slate-400 group-hover:border-[#D4AF37] group-hover:text-[#D4AF37]'
                  }`}
                >
                  <Briefcase className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </div>

                {/* Experience Card */}
                <div className="p-6 sm:p-8 rounded-2xl bg-[#10243E]/60 border border-slate-800 hover:border-[#D4AF37]/40 transition-all duration-300 shadow-xl group-hover:shadow-2xl group-hover:-translate-y-0.5">
                  {/* Top Metadata Row (Zero-Pill Discipline: Unboxed Text with Separators) */}
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-2 text-xs text-slate-400">
                      <span className="flex items-center gap-1 font-medium text-[#D4AF37]">
                        <Calendar className="w-3.5 h-3.5" />
                        {exp.duration}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="flex items-center gap-1 text-slate-300">
                        <MapPin className="w-3.5 h-3.5 text-slate-400" />
                        {exp.location}
                      </span>
                    </div>

                    <div className="text-xs font-semibold text-emerald-400">
                      {exp.employmentType}
                    </div>
                  </div>

                  {/* Title & Organization */}
                  <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-[#D4AF37] transition-colors mb-1">
                    {exp.role}
                  </h3>
                  <div className="flex items-center gap-1.5 text-sm font-semibold text-slate-300 mb-4">
                    <Building2 className="w-4 h-4 text-emerald-400" />
                    <span>{exp.organization}</span>
                  </div>

                  {/* Details Paragraph */}
                  <p className="text-sm text-slate-300 leading-relaxed mb-6">
                    {exp.details}
                  </p>

                  {/* Focus Areas List */}
                  <div className="pt-4 border-t border-slate-700/60">
                    <div className="text-xs font-semibold text-[#D4AF37] uppercase tracking-wider mb-2">
                      Key Competencies & Core Focus:
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {exp.focusAreas.map((focus, fIdx) => (
                        <div key={fIdx} className="flex items-center gap-2 text-xs text-slate-300">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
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
