import React from 'react';
import { X, Printer, Download, Mail, Phone, MapPin, Award, CheckCircle2 } from 'lucide-react';
import {
  PERSONAL_INFO,
  ABOUT_ME_TEXT,
  EDUCATION_LIST,
  PROFESSIONAL_EXPERIENCE,
  LANGUAGES_DATA,
  CORE_SKILLS,
} from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/75 backdrop-blur-sm overflow-y-auto">
      <div className="bg-white dark:bg-[#141519] border border-slate-200 dark:border-white/15 rounded-2xl w-full max-w-4xl max-h-[92vh] flex flex-col shadow-2xl overflow-hidden my-auto">
        
        {/* Modal Toolbar Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-[#235088] dark:bg-[#191a1f] border-b border-white/10 shrink-0 no-print">
          <div className="flex items-center gap-2">
            <Award className="w-5 h-5 text-[#7cc9ff]" />
            <span className="text-sm font-bold text-white tracking-wide">
              Academic Curriculum Vitae (CV) — Muhammad Bilal Shah
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handlePrint}
              className="px-3.5 py-1.5 text-xs font-semibold text-white bg-[#108ce4] hover:bg-[#38a6f5] rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / Save as PDF</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-200 hover:text-white hover:bg-white/15 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* CV Printable Body */}
        <div className="p-6 sm:p-10 overflow-y-auto bg-[#f8fafc] dark:bg-[#141519] print:bg-white print:text-black space-y-8 text-[#444b51] dark:text-slate-200">
          
          {/* Header Section */}
          <div className="border-b border-slate-200 dark:border-white/10 pb-6 print:border-black">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-[#10171f] dark:text-white print:text-black">
                  MUHAMMAD BILAL SHAH
                </h1>
                <div className="font-arabic text-xl text-[#235088] dark:text-[#d4af37] print:text-black mt-1">
                  محمد بلال شاہ
                </div>
                <p className="text-sm font-semibold text-[#108ce4] print:text-gray-800 mt-1">
                  Arabic Language Educator | Arabic Literature Researcher | M.Phil. Arabic Scholar
                </p>
              </div>

              <div className="text-xs text-[#444b51] dark:text-slate-300 print:text-gray-700 space-y-1 sm:text-right">
                <div className="flex items-center sm:justify-end gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#108ce4]" />
                  <span>{PERSONAL_INFO.location}</span>
                </div>
                <div className="flex items-center sm:justify-end gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-[#108ce4]" />
                  <span>{PERSONAL_INFO.phoneInternational}</span>
                </div>
                <div className="flex items-center sm:justify-end gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-[#108ce4]" />
                  <span>{PERSONAL_INFO.email}</span>
                </div>
                <div className="flex items-center sm:justify-end gap-1.5 text-[11px]">
                  <span className="font-semibold text-[#235088] dark:text-[#d4af37]">Scholar Citations:</span>
                  <a
                    href={PERSONAL_INFO.googleScholarUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#DD303E] hover:underline"
                  >
                    Google Scholar Profile
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Academic Statement */}
          <div>
            <h2 className="text-xs font-bold uppercase tracking-widest text-[#108ce4] print:text-black mb-2 border-b border-slate-200 dark:border-white/10 pb-1">
              Executive Scholarly Profile
            </h2>
            <p className="text-xs sm:text-sm text-[#444b51] dark:text-slate-300 print:text-gray-800 leading-relaxed">
              {ABOUT_ME_TEXT.split('\n\n')[0]}
            </p>
          </div>

          {/* Education */}
          <div>
            <h2 className="text-xs font-bold uppercase tracking-widest text-[#108ce4] print:text-black mb-3 border-b border-slate-200 dark:border-white/10 pb-1">
              Education & Academic Qualifications
            </h2>
            <div className="space-y-4">
              {EDUCATION_LIST.map((edu) => (
                <div key={edu.id} className="space-y-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-sm font-bold text-[#10171f] dark:text-white print:text-black">
                      {edu.degree}
                    </h3>
                    <span className="text-xs tabular-nums text-[#606060] dark:text-slate-400 print:text-gray-600">
                      {edu.duration}
                    </span>
                  </div>
                  <div className="text-xs font-semibold text-[#235088] dark:text-[#d4af37] print:text-gray-800 flex items-center gap-2">
                    <span>{edu.institution}</span>
                    {edu.grade && <span>· {edu.grade}</span>}
                    {edu.status && <span>· {edu.status}</span>}
                  </div>
                  <p className="text-xs text-[#444b51] dark:text-slate-300 print:text-gray-700 leading-normal">
                    {edu.focus}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Professional Experience */}
          <div>
            <h2 className="text-xs font-bold uppercase tracking-widest text-[#108ce4] print:text-black mb-3 border-b border-slate-200 dark:border-white/10 pb-1">
              Academic & Teaching Appointments
            </h2>
            <div className="space-y-4">
              {PROFESSIONAL_EXPERIENCE.map((exp) => (
                <div key={exp.id} className="space-y-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-sm font-bold text-[#10171f] dark:text-white print:text-black">
                      {exp.role} — <span className="font-semibold text-[#235088] dark:text-[#d4af37] print:text-gray-800">{exp.organization}</span>
                    </h3>
                    <span className="text-xs tabular-nums text-[#606060] dark:text-slate-400 print:text-gray-600">
                      {exp.duration}
                    </span>
                  </div>
                  <div className="text-[11px] text-[#606060] dark:text-slate-400 print:text-gray-600">
                    {exp.location} · {exp.employmentType}
                  </div>
                  <p className="text-xs text-[#444b51] dark:text-slate-300 print:text-gray-700 leading-normal">
                    {exp.details}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Core Skills & Languages */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
            <div>
              <h2 className="text-xs font-bold uppercase tracking-widest text-[#108ce4] print:text-black mb-2 border-b border-slate-200 dark:border-white/10 pb-1">
                Linguistic Competencies
              </h2>
              <div className="space-y-1 text-xs text-[#444b51] dark:text-slate-300 print:text-gray-800">
                {LANGUAGES_DATA.map((l) => (
                  <div key={l.name} className="flex justify-between">
                    <span className="font-semibold text-[#10171f] dark:text-white print:text-black">{l.name} ({l.nativeName}):</span>
                    <span>{l.proficiency}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-xs font-bold uppercase tracking-widest text-[#108ce4] print:text-black mb-2 border-b border-slate-200 dark:border-white/10 pb-1">
                Key Academic Disciplines
              </h2>
              <div className="flex flex-wrap gap-1.5 text-xs text-[#444b51] dark:text-slate-300 print:text-gray-800">
                {CORE_SKILLS.map((s, i) => (
                  <span key={s}>
                    {s}{i < CORE_SKILLS.length - 1 ? ' · ' : ''}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Digital Initiatives */}
          <div className="pt-2">
            <h2 className="text-xs font-bold uppercase tracking-widest text-[#108ce4] print:text-black mb-2 border-b border-slate-200 dark:border-white/10 pb-1">
              Digital Platforms & Ventures
            </h2>
            <p className="text-xs text-[#444b51] dark:text-slate-300 print:text-gray-700 leading-relaxed">
              Founder & Lead Instructor at <strong>Kanzul Arabi (کنز العربی)</strong> (https://kanzul-arabi.ai.studio) · International Apparel Venture: <strong>Azan Tracksuits</strong> (https://azan-tracksuits.ai.studio).
            </p>
          </div>

        </div>

      </div>
    </div>
  );
};
