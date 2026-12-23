import React, { useState } from 'react';
import {
  GraduationCap,
  BookOpen,
  Languages,
  Scroll,
  FileText,
  Layers,
  Laptop,
  Users,
  ArrowRight,
} from 'lucide-react';
import { EXPERTISE_AREAS } from '../data/portfolioData';
import { ExpertiseItem } from '../types/portfolio';
import { useLanguage } from '../context/LanguageContext';
import { TRANSLATIONS } from '../data/translations';

export const ExpertiseSection: React.FC = () => {
  const { language } = useLanguage();
  const t = TRANSLATIONS[language].expertise;
  const [activeCategory, setActiveCategory] = useState<'all' | 'academic' | 'pedagogy' | 'digital'>('all');
  const [selectedPillar, setSelectedPillar] = useState<ExpertiseItem | null>(null);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'GraduationCap': return GraduationCap;
      case 'BookOpen': return BookOpen;
      case 'Languages': return Languages;
      case 'Scroll': return Scroll;
      case 'FileText': return FileText;
      case 'Layers': return Layers;
      case 'Laptop': return Laptop;
      case 'Users': return Users;
      default: return BookOpen;
    }
  };

  const filteredPillars =
    activeCategory === 'all'
      ? EXPERTISE_AREAS
      : EXPERTISE_AREAS.filter((p) => p.category === activeCategory);

  return (
    <section
      id="expertise"
      className="py-20 bg-white dark:bg-[#141519] border-t border-slate-200/70 dark:border-white/10 transition-colors duration-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center mb-12">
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

          {/* Clean Segmented Control Filter Bar */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-1 p-1 bg-[#f3f4f6] dark:bg-[#252730] rounded-lg">
            {[
              { key: 'all' as const, label: t.allPillars },
              { key: 'academic' as const, label: t.linguisticsLit },
              { key: 'pedagogy' as const, label: t.pedagogyCommunity },
              { key: 'digital' as const, label: t.digitalEdTech },
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveCategory(tab.key)}
                className={`px-4 py-2 text-xs font-semibold rounded-md transition-all cursor-pointer whitespace-nowrap ${
                  activeCategory === tab.key
                    ? 'bg-[#108ce4] text-white shadow-sm'
                    : 'text-[#444b51] dark:text-slate-300 hover:text-[#108ce4]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* 8 Core Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {filteredPillars.map((pillar) => {
            const Icon = getIcon(pillar.iconName);
            const isSelected = selectedPillar?.id === pillar.id;

            return (
              <div
                key={pillar.id}
                onClick={() => setSelectedPillar(isSelected ? null : pillar)}
                className={`p-6 rounded-xl bg-[#f3f4f6] dark:bg-[#191a1f] border transition-all duration-200 cursor-pointer flex flex-col justify-between group hover:-translate-y-0.5 hover:shadow-md ${
                  isSelected
                    ? 'border-[#108ce4] ring-1 ring-[#108ce4]'
                    : 'border-slate-200/80 dark:border-white/10 hover:border-[#108ce4]'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-4">
                    <div className="w-11 h-11 rounded-lg bg-white dark:bg-[#252730] text-[#108ce4] flex items-center justify-center shadow-sm">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="font-arabic text-sm text-[#235088] dark:text-[#d4af37] text-end">
                      {pillar.arabicTitle}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-[#10171f] dark:text-white group-hover:text-[#108ce4] transition-colors leading-snug mb-2">
                    {pillar.title}
                  </h3>

                  <p className="text-xs text-[#606060] dark:text-[#9a9a9a] leading-relaxed mb-4">
                    {pillar.description}
                  </p>
                </div>

                <div className="pt-3.5 border-t border-slate-200/80 dark:border-white/10">
                  <div className="text-[11px] text-[#444b51] dark:text-slate-300 flex flex-wrap items-center gap-1.5">
                    {pillar.tags.map((tag, i) => (
                      <React.Fragment key={tag}>
                        <span>{tag}</span>
                        {i < pillar.tags.length - 1 && <span className="text-slate-400">·</span>}
                      </React.Fragment>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Selected Pillar Details Drawer */}
        {selectedPillar && (
          <div className="mt-8 p-6 rounded-xl bg-[#f3f4f6] dark:bg-[#191a1f] border border-[#108ce4]/60 shadow-md">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 text-xs text-[#108ce4] font-semibold mb-1">
                  <span>{t.selectedDeepDive}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-arabic">{selectedPillar.arabicTitle}</span>
                </div>
                <h4 className="text-lg font-bold text-[#10171f] dark:text-white">
                  {selectedPillar.title}
                </h4>
                <p className="text-sm text-[#444b51] dark:text-slate-300 mt-1 max-w-3xl">
                  {selectedPillar.description}
                </p>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <a
                  href="#contact"
                  className="theme-main-btn text-xs py-2 px-4"
                >
                  <span>{t.requestConsultation}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
                <button
                  onClick={() => setSelectedPillar(null)}
                  className="px-3 py-2 text-xs font-semibold text-[#606060] dark:text-slate-300 hover:text-[#10171f] dark:hover:text-white cursor-pointer"
                >
                  {t.close}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
