import React, { useState } from 'react';
import {
  GraduationCap,
  Calendar,
  Award,
  Play,
  ExternalLink,
  CheckCircle2,
  BookmarkCheck,
  Youtube,
} from 'lucide-react';
import { EDUCATION_LIST, FEATURED_LECTURE, LECTURE_VIDEOS, PERSONAL_INFO } from '../data/portfolioData';
import { useLanguage } from '../context/LanguageContext';
import { TRANSLATIONS } from '../data/translations';

export const EducationSection: React.FC = () => {
  const { language } = useLanguage();
  const t = TRANSLATIONS[language].education;
  const [selectedVideo, setSelectedVideo] = useState(LECTURE_VIDEOS[0]);

  return (
    <section
      id="education"
      className="py-20 bg-white dark:bg-[#141519] border-t border-slate-200/70 dark:border-white/10 transition-colors duration-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center mb-14">
          <p className="text-xs font-semibold text-[#DD303E] mb-1.5">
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

        {/* Media Showcase Panel — ubaidraza.net clean polished media player framing */}
        <div
          id="lectures"
          className="mb-14 p-6 sm:p-8 rounded-2xl bg-[#f3f4f6] dark:bg-[#191a1f] border border-slate-200 dark:border-white/10 shadow-sm"
        >
          <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-slate-200 dark:border-white/10 mb-6">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-lg bg-[#DD303E] flex items-center justify-center text-white shadow-sm shrink-0">
                <Youtube className="w-6 h-6" />
              </div>
              <div>
                <div className="text-xs text-[#606060] dark:text-[#9a9a9a] flex flex-wrap items-center gap-1.5">
                  <span className="font-semibold text-[#DD303E]">Video Lecture Player</span>
                  <span aria-hidden="true">·</span>
                  <span>{FEATURED_LECTURE.platform}</span>
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-[#10171f] dark:text-white mt-0.5">
                  {selectedVideo.title}
                </h3>
              </div>
            </div>

            <a
              href={PERSONAL_INFO.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 text-xs font-bold text-white bg-[#DD303E] hover:bg-[#c12432] rounded-lg shadow-sm transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0"
            >
              <Youtube className="w-4 h-4" />
              <span>Subscribe to @KanzulArabi</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-85" />
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
            {/* Embedded YouTube Player */}
            <div className="lg:col-span-7 space-y-3">
              <div className="aspect-video w-full rounded-xl overflow-hidden bg-black shadow-md border border-slate-200 dark:border-white/10">
                <iframe
                  src={selectedVideo.embedUrl}
                  title={selectedVideo.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  className="w-full h-full border-0"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 text-xs px-1">
                <span className="font-arabic text-base text-[#235088] dark:text-[#d4af37] font-bold">
                  {selectedVideo.arabicTitle}
                </span>
                <a
                  href={selectedVideo.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#DD303E] hover:underline font-semibold inline-flex items-center gap-1"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Watch on YouTube</span>
                </a>
              </div>
            </div>

            {/* Lecture Breakdown & Playlist Switcher */}
            <div className="lg:col-span-5 space-y-4">
              <div className="p-5 rounded-xl bg-white dark:bg-[#141519] border border-slate-200/80 dark:border-white/10">
                <div className="text-xs font-bold text-[#108ce4] mb-1 flex items-center gap-1.5">
                  <BookmarkCheck className="w-4 h-4" />
                  <span>Lecture Notes & Topics</span>
                </div>
                <h4 className="text-sm sm:text-base font-bold text-[#10171f] dark:text-white mb-2">
                  {FEATURED_LECTURE.series}
                </h4>
                <p className="text-xs text-[#606060] dark:text-[#9a9a9a] leading-relaxed mb-4">
                  {FEATURED_LECTURE.description}
                </p>

                <div className="space-y-1.5 pt-3 border-t border-slate-200/80 dark:border-white/10">
                  {FEATURED_LECTURE.keyTopics.map((topic, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-[#444b51] dark:text-slate-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#108ce4] shrink-0 mt-0.5" />
                      <span>{topic}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                {LECTURE_VIDEOS.map((vid) => {
                  const isActive = selectedVideo.id === vid.id;
                  return (
                    <button
                      key={vid.id}
                      onClick={() => setSelectedVideo(vid)}
                      className={`w-full p-3.5 rounded-xl border text-start transition-all flex items-center justify-between gap-3 cursor-pointer ${
                        isActive
                          ? 'bg-white dark:bg-[#252730] border-[#DD303E] shadow-sm'
                          : 'bg-white/70 dark:bg-[#141519] border-slate-200/80 dark:border-white/10 hover:border-[#108ce4]'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div
                          className={`p-2 rounded-lg shrink-0 ${
                            isActive
                              ? 'bg-[#DD303E] text-white'
                              : 'bg-[#f3f4f6] dark:bg-[#252730] text-[#444b51] dark:text-slate-300'
                          }`}
                        >
                          <Play className="w-3.5 h-3.5 fill-current" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-xs font-bold text-[#10171f] dark:text-white truncate">
                            {vid.title}
                          </div>
                          <div className="text-[11px] text-[#606060] dark:text-[#9a9a9a]">
                            {vid.category}
                          </div>
                        </div>
                      </div>
                      <span
                        className={`text-[11px] font-semibold shrink-0 ${
                          isActive ? 'text-[#DD303E]' : 'text-[#108ce4]'
                        }`}
                      >
                        {isActive ? 'Playing' : 'Watch'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Academic Degrees */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {EDUCATION_LIST.map((edu) => (
            <div
              key={edu.id}
              className="p-7 rounded-xl bg-[#f3f4f6] dark:bg-[#191a1f] border border-slate-200/80 dark:border-white/10 hover:border-[#108ce4] hover:shadow-md transition-all duration-200 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="p-2.5 rounded-lg bg-white dark:bg-[#252730] text-[#108ce4] shadow-sm">
                    <GraduationCap className="w-6 h-6" />
                  </div>
                  {edu.arabicDegree && (
                    <span className="font-arabic text-base text-[#235088] dark:text-[#d4af37] text-end">
                      {edu.arabicDegree}
                    </span>
                  )}
                </div>

                <h3 className="text-xl font-bold text-[#10171f] dark:text-white mb-1">
                  {edu.degree}
                </h3>
                <div className="text-sm font-semibold text-[#108ce4] mb-3">
                  {edu.institution}
                </div>

                <div className="flex flex-wrap items-center gap-2 text-xs text-[#606060] dark:text-[#9a9a9a] mb-5 pb-4 border-b border-slate-200/80 dark:border-white/10">
                  <span className="inline-flex items-center gap-1 font-medium text-[#444b51] dark:text-slate-200">
                    <Calendar className="w-3.5 h-3.5 text-[#108ce4]" />
                    {edu.duration}
                  </span>
                  {edu.grade && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1 font-bold text-[#235088] dark:text-[#d4af37]">
                        <Award className="w-3.5 h-3.5" />
                        {edu.grade}
                      </span>
                    </>
                  )}
                  {edu.status && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="font-semibold text-[#108ce4]">{edu.status}</span>
                    </>
                  )}
                </div>

                <p className="text-xs sm:text-sm text-[#444b51] dark:text-slate-300 leading-relaxed mb-5">
                  {edu.focus}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-200/80 dark:border-white/10 space-y-1.5">
                {edu.highlights.map((h, hIdx) => (
                  <div key={hIdx} className="flex items-start gap-2 text-xs text-[#444b51] dark:text-slate-300">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#108ce4] shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
