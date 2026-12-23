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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200 overflow-y-auto">
      <div className="bg-[#0B192C] border border-[#D4AF37]/50 rounded-2xl w-full max-w-4xl max-h-[92vh] flex flex-col shadow-2xl overflow-hidden my-auto">
        
        {/* Modal Toolbar Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-[#10243E] border-b border-slate-700/80 shrink-0 no-print">
          <div className="flex items-center gap-2">
            <Award className="w-5 h-5 text-[#D4AF37]" />
            <span className="text-sm font-bold text-white uppercase tracking-wider">
              Academic Curriculum Vitae (CV) — Muhammad Bilal Shah
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handlePrint}
              className="px-3.5 py-1.5 text-xs font-semibold text-[#0B192C] bg-[#D4AF37] hover:bg-[#E5C358] rounded-lg transition-colors flex items-center gap-1.5 shadow-sm"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / Save as PDF</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-700/60 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* CV Printable Body */}
        <div className="p-6 sm:p-10 overflow-y-auto bg-slate-900/60 print:bg-white print:text-black space-y-8 text-slate-200">
          
          {/* Header Section */}
          <div className="border-b border-slate-700 pb-6 print:border-black">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-white print:text-black">
                  MUHAMMAD BILAL SHAH
                </h1>
                <div className="font-arabic text-xl text-[#D4AF37] print:text-black mt-1">
                  محمد بلال شاہ
                </div>
                <p className="text-sm font-semibold text-emerald-400 print:text-gray-800 mt-1">
                  Arabic Language Educator | Arabic Literature Researcher | M.Phil. Arabic Scholar
                </p>
              </div>

              <div className="text-xs text-slate-300 print:text-gray-700 space-y-1 sm:text-right">
                <div className="flex items-center sm:justify-end gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>{PERSONAL_INFO.location}</span>
                </div>
                <div className="flex items-center sm:justify-end gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>{PERSONAL_INFO.phoneInternational}</span>
                </div>
                <div className="flex items-center sm:justify-end gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>{PERSONAL_INFO.email}</span>
                </div>
                <div className="flex items-center sm:justify-end gap-1.5 text-[11px]">
                  <span className="text-[#D4AF37] font-semibold">Scholar Citations:</span>
                  <a
                    href={PERSONAL_INFO.googleScholarUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-red-400 hover:text-red-300 underline"
                  >
                    Google Scholar Profile
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Academic Statement */}
          <div>
            <h2 className="text-xs font-bold uppercase tracking-widest text-[#D4AF37] print:text-black mb-2 border-b border-slate-800 pb-1">
              Executive Scholarly Profile
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 print:text-gray-800 leading-relaxed">
              {ABOUT_ME_TEXT.split('\n\n')[0]}
            </p>
          </div>

          {/* Education */}
          <div>
            <h2 className="text-xs font-bold uppercase tracking-widest text-[#D4AF37] print:text-black mb-3 border-b border-slate-800 pb-1">
              Education & Academic Qualifications
            </h2>
            <div className="space-y-4">
              {EDUCATION_LIST.map((edu) => (
                <div key={edu.id} className="space-y-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-sm font-bold text-white print:text-black">
                      {edu.degree}
                    </h3>
                    <span className="text-xs font-mono text-slate-400 print:text-gray-600">
                      {edu.duration}
                    </span>
                  </div>
                  <div className="text-xs font-semibold text-emerald-400 print:text-gray-800 flex items-center gap-2">
                    <span>{edu.institution}</span>
                    {edu.grade && <span>· {edu.grade}</span>}
                    {edu.status && <span>· {edu.status}</span>}
                  </div>
                  <p className="text-xs text-slate-300 print:text-gray-700 leading-normal">
                    {edu.focus}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Professional Experience */}
          <div>
            <h2 className="text-xs font-bold uppercase tracking-widest text-[#D4AF37] print:text-black mb-3 border-b border-slate-800 pb-1">
              Academic & Teaching Appointments
            </h2>
            <div className="space-y-4">
              {PROFESSIONAL_EXPERIENCE.map((exp) => (
                <div key={exp.id} className="space-y-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-sm font-bold text-white print:text-black">
                      {exp.role} — <span className="font-semibold text-emerald-400 print:text-gray-800">{exp.organization}</span>
                    </h3>
                    <span className="text-xs font-mono text-slate-400 print:text-gray-600">
                      {exp.duration}
                    </span>
                  </div>
                  <div className="text-[11px] text-slate-400 print:text-gray-600">
                    {exp.location} · {exp.employmentType}
                  </div>
                  <p className="text-xs text-slate-300 print:text-gray-700 leading-normal">
                    {exp.details}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Core Skills & Languages */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
            <div>
              <h2 className="text-xs font-bold uppercase tracking-widest text-[#D4AF37] print:text-black mb-2 border-b border-slate-800 pb-1">
                Linguistic Competencies
              </h2>
              <div className="space-y-1 text-xs text-slate-300 print:text-gray-800">
                {LANGUAGES_DATA.map((l) => (
                  <div key={l.name} className="flex justify-between">
                    <span className="font-semibold text-white print:text-black">{l.name} ({l.nativeName}):</span>
                    <span>{l.proficiency}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-xs font-bold uppercase tracking-widest text-[#D4AF37] print:text-black mb-2 border-b border-slate-800 pb-1">
                Key Academic Disciplines
              </h2>
              <div className="flex flex-wrap gap-1.5 text-xs text-slate-300 print:text-gray-800">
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
            <h2 className="text-xs font-bold uppercase tracking-widest text-[#D4AF37] print:text-black mb-2 border-b border-slate-800 pb-1">
              Digital Platform & Web Initiatives
            </h2>
            <p className="text-xs text-slate-300 print:text-gray-700">
              Founder & Lead Instructor at <strong>Kanzul Arabi (کنز العربی)</strong> (https://kanzul-arabi.ai.studio), providing digital Arabic curriculum and video instruction via YouTube (@KanzulArabi).
            </p>
          </div>

        </div>

      </div>
    </div>
  );
};
