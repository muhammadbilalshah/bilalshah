import React, { useState } from 'react';
import {
  GraduationCap,
  Calendar,
  Award,
  Sparkles,
  BookOpen,
  Play,
  ExternalLink,
  CheckCircle2,
  BookmarkCheck,
  Youtube,
  Radio,
  Share2,
} from 'lucide-react';
import { EDUCATION_LIST, FEATURED_LECTURE, LECTURE_VIDEOS, PERSONAL_INFO } from '../data/portfolioData';
import { useLanguage } from '../context/LanguageContext';
import { TRANSLATIONS } from '../data/translations';

export const EducationSection: React.FC = () => {
  const { language, isArabic } = useLanguage();
  const t = TRANSLATIONS[language].education;
  const [selectedVideo, setSelectedVideo] = useState(LECTURE_VIDEOS[0]);

  return (
    <section id="education" className="py-24 relative bg-[#081424] border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-red-950/60 border border-red-500/50 rounded-full text-xs font-bold uppercase tracking-widest text-red-400 mb-3 shadow-[0_0_15px_rgba(220,38,38,0.3)]">
            <Radio className="w-3.5 h-3.5 text-red-500 animate-pulse" />
            <span>{t.kicker}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            {t.heading}
          </h2>
          <div className="mt-2 font-arabic text-lg text-[#D4AF37]">
            {t.arabicSubtitle}
          </div>
          <p className="max-w-2xl text-slate-300 text-sm mt-3">
            {t.desc}
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-red-600 via-[#D4AF37] to-red-600 rounded-full mt-4" />
        </div>

        {/* 1. EMBEDDED VIDEO LECTURE SHOWCASE (Requested by User) */}
        <div id="lectures" className="mb-16 p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-[#10243E] via-[#0B192C] to-[#150a0a] border-2 border-red-600/60 shadow-[0_0_35px_rgba(220,38,38,0.25)] relative overflow-hidden">
          {/* Header Banner */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-700/80 mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-red-600 flex items-center justify-center text-white shadow-lg shadow-red-900/50">
                <Youtube className="w-6 h-6 fill-white" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-red-400 flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-red-500 animate-ping inline-block" />
                    Online Lecture Video Player
                  </span>
                  <span className="text-slate-500">·</span>
                  <span className="text-xs text-[#D4AF37] font-semibold">{FEATURED_LECTURE.platform}</span>
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-white mt-0.5">
                  {selectedVideo.title}
                </h3>
              </div>
            </div>

            {/* High-Attraction RED YouTube Channel CTA */}
            <a
              href={PERSONAL_INFO.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 text-xs font-bold text-white bg-gradient-to-r from-red-600 via-rose-600 to-red-700 hover:from-red-500 hover:to-rose-500 rounded-xl shadow-[0_0_15px_rgba(220,38,38,0.6)] hover:shadow-[0_0_25px_rgba(220,38,38,0.9)] transition-all flex items-center gap-2"
            >
              <Youtube className="w-4 h-4 fill-white" />
              <span>Subscribe to @KanzulArabi</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-80" />
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Responsive Video Player Frame */}
            <div className="lg:col-span-7 space-y-4">
              <div className="aspect-video w-full rounded-2xl overflow-hidden bg-black border-2 border-red-500/40 shadow-2xl relative">
                <iframe
                  src={selectedVideo.embedUrl}
                  title={selectedVideo.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  className="w-full h-full border-0"
                />
              </div>

              {/* Video metadata bar */}
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-300 px-1">
                <div className="flex items-center gap-2">
                  <span className="font-arabic text-[#D4AF37] text-sm font-bold">
                    {selectedVideo.arabicTitle}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <a
                    href={selectedVideo.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-red-400 hover:text-red-300 font-semibold flex items-center gap-1"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Watch on YouTube App</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Right: Lecture Breakdown & Topics */}
            <div className="lg:col-span-5 space-y-5">
              <div className="p-5 rounded-2xl bg-[#0B192C]/90 border border-slate-700/80">
                <div className="text-xs font-bold text-red-400 uppercase tracking-wider mb-1 flex items-center gap-1.5">
                  <BookmarkCheck className="w-4 h-4 text-red-500" />
                  <span>Lecture Breakdown & Syllabus Notes</span>
                </div>
                <h4 className="text-base font-bold text-white mb-2">{FEATURED_LECTURE.series}</h4>
                <p className="text-xs text-slate-300 leading-relaxed mb-4">
                  {FEATURED_LECTURE.description}
                </p>

                <div className="space-y-2 pt-2 border-t border-slate-800">
                  <div className="text-[11px] font-semibold text-[#D4AF37] uppercase">Topics Covered in this Video:</div>
                  {FEATURED_LECTURE.keyTopics.map((topic, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                      <span className="w-1.5 h-1.5 rounded-full bg-red-500 shrink-0 mt-1.5" />
                      <span>{topic}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Available Video Modules */}
              <div className="space-y-2">
                <div className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
                  Available Lectures & Playlists:
                </div>
                {LECTURE_VIDEOS.map((vid) => (
                  <button
                    key={vid.id}
                    onClick={() => setSelectedVideo(vid)}
                    className={`w-full p-3.5 rounded-xl border text-left transition-all flex items-center justify-between gap-3 ${
                      selectedVideo.id === vid.id
                        ? 'bg-red-950/40 border-red-500 shadow-md shadow-red-950/50'
                        : 'bg-[#10243E]/60 border-slate-800 hover:border-[#D4AF37]/50'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg ${selectedVideo.id === vid.id ? 'bg-red-600 text-white' : 'bg-slate-800 text-slate-300'}`}>
                        <Play className="w-3.5 h-3.5 fill-current" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-white">{vid.title}</div>
                        <div className="text-[11px] text-slate-400">{vid.category}</div>
                      </div>
                    </div>
                    <span className="text-[11px] font-mono font-semibold text-[#D4AF37] shrink-0">
                      {selectedVideo.id === vid.id ? 'NOW PLAYING' : 'WATCH'}
                    </span>
                  </button>
                ))}
              </div>

              {/* Red CTA Action Button */}
              <a
                href={PERSONAL_INFO.featuredVideoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 px-4 text-xs font-bold text-white bg-gradient-to-r from-red-600 via-rose-600 to-red-700 hover:from-red-500 hover:to-rose-500 rounded-xl shadow-lg shadow-red-950/60 flex items-center justify-center gap-2"
              >
                <Play className="w-4 h-4 fill-white" />
                <span>Open Featured Video on YouTube</span>
              </a>
            </div>
          </div>
        </div>

        {/* 2. MAIN EDUCATION SHOWCASE CARDS */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {EDUCATION_LIST.map((edu) => (
            <div
              key={edu.id}
              className="p-8 rounded-2xl bg-[#0B192C] border border-slate-800 hover:border-[#D4AF37]/50 transition-all duration-300 shadow-xl relative overflow-hidden flex flex-col justify-between group"
            >
              {/* Corner Ornament */}
              <div className="absolute top-0 right-0 w-28 h-28 bg-gradient-to-bl from-[#D4AF37]/10 to-transparent pointer-events-none" />

              <div>
                {/* Header with Arabic Title */}
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="p-3 rounded-xl bg-[#10243E] text-[#D4AF37] border border-[#D4AF37]/30">
                    <GraduationCap className="w-6 h-6" />
                  </div>
                  {edu.arabicDegree && (
                    <span className="font-arabic text-sm text-emerald-300 text-right">
                      {edu.arabicDegree}
                    </span>
                  )}
                </div>

                {/* Degree Title */}
                <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-[#D4AF37] transition-colors mb-1">
                  {edu.degree}
                </h3>

                {/* Institution & Status/Grade */}
                <div className="text-sm font-semibold text-emerald-400 mb-3">
                  {edu.institution}
                </div>

                {/* Metadata Row */}
                <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400 mb-6 pb-4 border-b border-slate-800">
                  <span className="flex items-center gap-1 font-medium text-slate-300">
                    <Calendar className="w-3.5 h-3.5 text-[#D4AF37]" />
                    {edu.duration}
                  </span>
                  {edu.grade && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="flex items-center gap-1 font-bold text-[#D4AF37]">
                        <Award className="w-3.5 h-3.5" />
                        {edu.grade}
                      </span>
                    </>
                  )}
                  {edu.status && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="text-emerald-400 font-semibold">{edu.status}</span>
                    </>
                  )}
                </div>

                {/* Focus / Activities */}
                <div className="mb-6">
                  <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                    Academic Scope & Focus:
                  </div>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {edu.focus}
                  </p>
                </div>
              </div>

              {/* Highlights */}
              <div className="pt-4 border-t border-slate-800/80">
                <div className="text-xs font-semibold text-[#D4AF37] uppercase tracking-wider mb-2">
                  Key Academic Distinctions:
                </div>
                <div className="space-y-1.5">
                  {edu.highlights.map((h, hIdx) => (
                    <div key={hIdx} className="flex items-start gap-2 text-xs text-slate-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
