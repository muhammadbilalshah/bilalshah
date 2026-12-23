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
  Sparkles,
  ArrowRight,
} from 'lucide-react';
import { EXPERTISE_AREAS } from '../data/portfolioData';
import { ExpertiseItem } from '../types/portfolio';
import { useLanguage } from '../context/LanguageContext';
import { TRANSLATIONS } from '../data/translations';

export const ExpertiseSection: React.FC = () => {
  const { language, isArabic } = useLanguage();
  const t = TRANSLATIONS[language].expertise;
  const [activeCategory, setActiveCategory] = useState<'all' | 'academic' | 'pedagogy' | 'digital'>('all');
  const [selectedPillar, setSelectedPillar] = useState<ExpertiseItem | null>(null);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'GraduationCap':
        return GraduationCap;
      case 'BookOpen':
        return BookOpen;
      case 'Languages':
        return Languages;
      case 'Scroll':
        return Scroll;
      case 'FileText':
        return FileText;
      case 'Layers':
        return Layers;
      case 'Laptop':
        return Laptop;
      case 'Users':
        return Users;
      default:
        return BookOpen;
    }
  };

  const filteredPillars =
    activeCategory === 'all'
      ? EXPERTISE_AREAS
      : EXPERTISE_AREAS.filter((p) => p.category === activeCategory);

  return (
    <section id="expertise" className="py-24 relative bg-[#081424] border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-12">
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
          <p className="max-w-2xl text-slate-300 text-sm mt-3">
            {t.desc}
          </p>
          <div className="w-16 h-1 bg-[#D4AF37] rounded-full mt-4" />

          {/* Interactive Filter Tabs (functional segmented control) */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-1.5 p-1 bg-[#10243E] border border-slate-800 rounded-xl">
            <button
              onClick={() => setActiveCategory('all')}
              className={`px-4 py-2 text-xs font-medium rounded-lg transition-all ${
                activeCategory === 'all'
                  ? 'bg-[#D4AF37] text-[#0B192C] font-bold shadow-md'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              {t.allPillars}
            </button>
            <button
              onClick={() => setActiveCategory('academic')}
              className={`px-4 py-2 text-xs font-medium rounded-lg transition-all ${
                activeCategory === 'academic'
                  ? 'bg-[#D4AF37] text-[#0B192C] font-bold shadow-md'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              {t.linguisticsLit}
            </button>
            <button
              onClick={() => setActiveCategory('pedagogy')}
              className={`px-4 py-2 text-xs font-medium rounded-lg transition-all ${
                activeCategory === 'pedagogy'
                  ? 'bg-[#D4AF37] text-[#0B192C] font-bold shadow-md'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              {t.pedagogyCommunity}
            </button>
            <button
              onClick={() => setActiveCategory('digital')}
              className={`px-4 py-2 text-xs font-medium rounded-lg transition-all ${
                activeCategory === 'digital'
                  ? 'bg-[#D4AF37] text-[#0B192C] font-bold shadow-md'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              {t.digitalEdTech}
            </button>
          </div>
        </div>

        {/* 8 Core Pillars Interactive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredPillars.map((pillar) => {
            const Icon = getIcon(pillar.iconName);
            const isSelected = selectedPillar?.id === pillar.id;

            return (
              <div
                key={pillar.id}
                onClick={() => setSelectedPillar(isSelected ? null : pillar)}
                className={`p-6 rounded-2xl bg-[#0B192C] border transition-all duration-300 cursor-pointer flex flex-col justify-between group ${
                  isSelected
                    ? 'border-[#D4AF37] ring-1 ring-[#D4AF37] shadow-xl shadow-[#D4AF37]/10 -translate-y-1'
                    : 'border-slate-800 hover:border-[#D4AF37]/50 hover:shadow-lg hover:-translate-y-1'
                }`}
              >
                <div>
                  {/* Top Bar with Icon and Arabic Tag */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#10243E] to-[#0F5132]/40 border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37] group-hover:scale-110 group-hover:border-[#D4AF37] transition-all">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="font-arabic text-sm text-emerald-400/80 group-hover:text-emerald-300 transition-colors">
                      {pillar.arabicTitle}
                    </span>
                  </div>

                  {/* Pillar Title */}
                  <h3 className="text-base font-bold text-white group-hover:text-[#D4AF37] transition-colors leading-snug mb-2">
                    {pillar.title}
                  </h3>

                  {/* Description */}
                  <p className="text-xs text-slate-300 leading-relaxed mb-4">
                    {pillar.description}
                  </p>
                </div>

                {/* Tags (Zero-Pill Discipline: unboxed text with typographic separators) */}
                <div className="pt-4 border-t border-slate-800/80">
                  <div className="text-[11px] text-slate-400 flex flex-wrap items-center gap-1.5">
                    {pillar.tags.map((tag, i) => (
                      <React.Fragment key={tag}>
                        <span className="text-slate-300 hover:text-[#D4AF37] transition-colors">
                          {tag}
                        </span>
                        {i < pillar.tags.length - 1 && <span className="text-slate-600">·</span>}
                      </React.Fragment>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Dedicated Expanded Details Drawer if a card is selected */}
        {selectedPillar && (
          <div className="mt-8 p-6 rounded-2xl bg-[#10243E]/80 border border-[#D4AF37]/40 shadow-2xl animate-in fade-in duration-200">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 text-xs text-[#D4AF37] font-semibold mb-1">
                  <span>Selected Pillar Deep Dive</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-arabic">{selectedPillar.arabicTitle}</span>
                </div>
                <h4 className="text-xl font-bold text-white">{selectedPillar.title}</h4>
                <p className="text-sm text-slate-300 mt-1 max-w-3xl">{selectedPillar.description}</p>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <a
                  href="#contact"
                  className="px-4 py-2 text-xs font-semibold text-[#0B192C] bg-[#D4AF37] hover:bg-[#E5C358] rounded-lg transition-colors flex items-center gap-1.5"
                >
                  <span>Request Tutoring / Consultation</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
                <button
                  onClick={() => setSelectedPillar(null)}
                  className="px-3 py-2 text-xs text-slate-400 hover:text-white"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
