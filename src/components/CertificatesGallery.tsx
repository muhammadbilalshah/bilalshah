import React, { useState, useEffect } from 'react';
import {
  Award,
  Search,
  ZoomIn,
  ZoomOut,
  RotateCw,
  X,
  Upload,
  Calendar,
  Building,
  CheckCircle2,
  Download,
  Eye,
  Sparkles,
  Layers,
  RotateCcw,
} from 'lucide-react';
import { INITIAL_CERTIFICATES } from '../data/portfolioData';
import { CertificateCategory, CertificateItem } from '../types/portfolio';
import { useLanguage } from '../context/LanguageContext';
import { TRANSLATIONS } from '../data/translations';

export const CertificatesGallery: React.FC = () => {
  const { language, isArabic } = useLanguage();
  const t = TRANSLATIONS[language].certificates;

  const [certificates, setCertificates] = useState<CertificateItem[]>(() => {
    try {
      const saved = localStorage.getItem('mbs_certificates_data');
      if (saved) {
        return JSON.parse(saved);
      }
    } catch {
      // fallback
    }
    return INITIAL_CERTIFICATES;
  });

  const [activeTab, setActiveTab] = useState<CertificateCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Lightbox State
  const [selectedCert, setSelectedCert] = useState<CertificateItem | null>(null);
  const [zoomLevel, setZoomLevel] = useState<number>(1);
  const [rotation, setRotation] = useState<number>(0);

  // Upload/Replace Modal State
  const [editingCertId, setEditingCertId] = useState<string | null>(null);
  const [customImageUrl, setCustomImageUrl] = useState('');

  // Persist to local storage
  const saveCertificates = (newList: CertificateItem[]) => {
    setCertificates(newList);
    try {
      localStorage.setItem('mbs_certificates_data', JSON.stringify(newList));
    } catch (e) {
      console.warn('Storage quota exceeded for custom certificates', e);
    }
  };

  // Open Lightbox
  const openLightbox = (cert: CertificateItem) => {
    setSelectedCert(cert);
    setZoomLevel(1);
    setRotation(0);
  };

  const closeLightbox = () => {
    setSelectedCert(null);
    setZoomLevel(1);
    setRotation(0);
  };

  // Zoom controls
  const handleZoomIn = () => setZoomLevel((prev) => Math.min(prev + 0.25, 3));
  const handleZoomOut = () => setZoomLevel((prev) => Math.max(prev - 0.25, 0.5));
  const handleResetZoom = () => {
    setZoomLevel(1);
    setRotation(0);
  };
  const handleRotate = () => setRotation((prev) => (prev + 90) % 360);

  // Keyboard navigation for lightbox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!selectedCert) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === '+' || e.key === '=') handleZoomIn();
      if (e.key === '-') handleZoomOut();
      if (e.key === 'r' || e.key === 'R') handleRotate();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedCert]);

  // Image replacement handlers
  const handleFileReplacement = (certId: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const dataUrl = event.target?.result as string;
      const updated = certificates.map((c) =>
        c.id === certId ? { ...c, imageUrl: dataUrl } : c
      );
      saveCertificates(updated);
      if (selectedCert?.id === certId) {
        setSelectedCert({ ...selectedCert, imageUrl: dataUrl });
      }
      setEditingCertId(null);
    };
    reader.readAsDataURL(file);
  };

  const handleUrlReplacement = (certId: string) => {
    if (!customImageUrl.trim()) return;
    const updated = certificates.map((c) =>
      c.id === certId ? { ...c, imageUrl: customImageUrl.trim() } : c
    );
    saveCertificates(updated);
    if (selectedCert?.id === certId) {
      setSelectedCert({ ...selectedCert, imageUrl: customImageUrl.trim() });
    }
    setCustomImageUrl('');
    setEditingCertId(null);
  };

  const handleResetToDefault = (certId: string) => {
    const defaultItem = INITIAL_CERTIFICATES.find((c) => c.id === certId);
    if (!defaultItem) return;
    const updated = certificates.map((c) =>
      c.id === certId ? { ...c, imageUrl: defaultItem.imageUrl } : c
    );
    saveCertificates(updated);
    if (selectedCert?.id === certId) {
      setSelectedCert({ ...selectedCert, imageUrl: defaultItem.imageUrl });
    }
    setEditingCertId(null);
  };

  // Filter logic
  const filteredCertificates = certificates.filter((cert) => {
    const matchesCategory = activeTab === 'all' || cert.category === activeTab;
    const matchesSearch =
      cert.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cert.issuer.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (cert.arabicTitle && cert.arabicTitle.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const categoryTabs: { key: CertificateCategory; label: string; count: number }[] = [
    { key: 'all', label: t.allTab, count: certificates.length },
    {
      key: 'university',
      label: t.universityTab,
      count: certificates.filter((c) => c.category === 'university').length,
    },
    {
      key: 'kanzul_madaris',
      label: t.kanzulMadarisTab,
      count: certificates.filter((c) => c.category === 'kanzul_madaris').length,
    },
    {
      key: 'digiskills',
      label: t.digiskillsTab,
      count: certificates.filter((c) => c.category === 'digiskills').length,
    },
    {
      key: 'experience',
      label: t.experienceTab,
      count: certificates.filter((c) => c.category === 'experience').length,
    },
  ];

  return (
    <section id="certificates" className="py-24 relative bg-[#0B192C]">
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
        </div>

        {/* Filter Bar & Search */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10 pb-6 border-b border-slate-800">
          
          {/* Category Tabs (Segmented control) */}
          <div className="flex flex-wrap items-center gap-1.5 p-1 bg-[#10243E] border border-slate-800 rounded-xl w-full md:w-auto">
            {categoryTabs.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`px-3.5 py-1.5 text-xs font-medium rounded-lg transition-all whitespace-nowrap ${
                  activeTab === tab.key
                    ? 'bg-[#D4AF37] text-[#0B192C] font-bold shadow-sm'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {tab.label} ({tab.count})
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-64">
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search by degree or board..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 bg-[#10243E] border border-slate-800 rounded-lg text-xs text-white placeholder-slate-400 focus:outline-none focus:border-[#D4AF37]"
            />
          </div>
        </div>

        {/* Certificate Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredCertificates.map((cert) => (
            <div
              key={cert.id}
              className="rounded-2xl bg-[#081524] border border-slate-800 hover:border-[#D4AF37]/60 transition-all duration-300 shadow-xl overflow-hidden flex flex-col justify-between group hover:-translate-y-1"
            >
              {/* Image Preview Slot */}
              <div
                onClick={() => openLightbox(cert)}
                className="relative aspect-[4/3] bg-slate-950 overflow-hidden cursor-pointer group/img"
              >
                <img
                  src={cert.imageUrl}
                  alt={cert.title}
                  className="w-full h-full object-cover group-hover/img:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />

                {/* Overlay hover effect */}
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover/img:opacity-100 transition-opacity duration-200 flex items-center justify-center gap-3">
                  <span className="p-2.5 rounded-full bg-[#D4AF37] text-[#0B192C] font-bold shadow-lg flex items-center gap-1.5 text-xs">
                    <Eye className="w-4 h-4" />
                    <span>View Scan</span>
                  </span>
                </div>

                {/* Grade Badge */}
                {cert.grade && (
                  <div className="absolute top-2.5 right-2.5 bg-[#0B192C]/90 backdrop-blur-md border border-[#D4AF37]/40 text-[#D4AF37] text-[10px] font-bold px-2 py-0.5 rounded-md shadow-md">
                    {cert.grade}
                  </div>
                )}
              </div>

              {/* Card Body */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  {/* Category & Arabic Subtitle */}
                  <div className="flex items-center justify-between text-[11px] text-slate-400 mb-1">
                    <span className="text-emerald-400 font-medium">{cert.issuer}</span>
                    <span className="font-arabic text-slate-300">{cert.arabicTitle}</span>
                  </div>

                  {/* Title */}
                  <h3
                    onClick={() => openLightbox(cert)}
                    className="text-sm font-bold text-white group-hover:text-[#D4AF37] transition-colors leading-snug cursor-pointer mb-2"
                  >
                    {cert.title}
                  </h3>

                  <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed mb-4">
                    {cert.description}
                  </p>
                </div>

                {/* Footer Controls: Scan Replacement & Full View */}
                <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between gap-2">
                  <div className="text-[11px] text-slate-500 font-mono">
                    {cert.issueDate}
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setEditingCertId(cert.id)}
                      className="px-2 py-1 text-[11px] font-medium text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 rounded transition-colors flex items-center gap-1"
                      title="Upload or swap scanned document image"
                    >
                      <Upload className="w-3 h-3 text-[#D4AF37]" />
                      <span>Replace</span>
                    </button>
                    <button
                      onClick={() => openLightbox(cert)}
                      className="px-2.5 py-1 text-[11px] font-semibold text-[#0B192C] bg-[#D4AF37] hover:bg-[#E5C358] rounded transition-colors flex items-center gap-1"
                    >
                      <ZoomIn className="w-3 h-3" />
                      <span>Zoom</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Replace / Upload Modal */}
        {editingCertId && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="bg-[#0B192C] border border-[#D4AF37]/50 rounded-2xl w-full max-w-md overflow-hidden shadow-2xl p-6">
              <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-4">
                <h4 className="text-sm font-bold text-white flex items-center gap-2">
                  <Upload className="w-4 h-4 text-[#D4AF37]" />
                  <span>Update Certificate Scan</span>
                </h4>
                <button
                  onClick={() => setEditingCertId(null)}
                  className="p-1 text-slate-400 hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <p className="text-xs text-slate-300 mb-4">
                Insert your actual scanned document, diploma, or DigiSkills certificate. The image is saved locally in your browser.
              </p>

              {/* Upload from file */}
              <label className="flex flex-col items-center justify-center gap-2 p-5 bg-[#10243E] border border-dashed border-[#D4AF37]/40 rounded-xl cursor-pointer hover:bg-[#152e4d] transition-colors mb-4">
                <Upload className="w-5 h-5 text-[#D4AF37]" />
                <span className="text-xs font-semibold text-slate-200">
                  Select Scanned File (JPG, PNG, PDF image)
                </span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleFileReplacement(editingCertId, e)}
                  className="hidden"
                />
              </label>

              {/* Or enter URL */}
              <div className="space-y-2 mb-6">
                <label className="block text-[11px] font-semibold text-slate-400 uppercase">
                  Or paste direct image URL:
                </label>
                <div className="flex gap-2">
                  <input
                    type="url"
                    placeholder="https://example.com/sanad.jpg"
                    value={customImageUrl}
                    onChange={(e) => setCustomImageUrl(e.target.value)}
                    className="flex-1 px-3 py-2 bg-[#10243E] border border-slate-700 rounded-lg text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#D4AF37]"
                  />
                  <button
                    onClick={() => handleUrlReplacement(editingCertId)}
                    className="px-3 py-2 text-xs font-semibold text-[#0B192C] bg-[#D4AF37] rounded-lg"
                  >
                    Apply
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-slate-800">
                <button
                  onClick={() => handleResetToDefault(editingCertId)}
                  className="text-xs text-slate-400 hover:text-white flex items-center gap-1"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Reset to Default
                </button>
                <button
                  onClick={() => setEditingCertId(null)}
                  className="px-4 py-1.5 text-xs text-slate-300 hover:text-white"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}

        {/* FULLSCREEN LIGHTBOX / ZOOM MODAL */}
        {selectedCert && (
          <div className="fixed inset-0 z-50 flex flex-col bg-black/95 backdrop-blur-xl animate-in fade-in duration-200">
            {/* Lightbox Top Bar */}
            <div className="flex items-center justify-between px-6 py-4 bg-[#0B192C]/90 border-b border-slate-800 z-10 shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#0F5132] border border-[#D4AF37]/50 flex items-center justify-center text-[#D4AF37]">
                  <Award className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white leading-tight">
                    {selectedCert.title}
                  </h3>
                  <div className="flex items-center gap-2 text-xs text-slate-400">
                    <span className="text-emerald-400">{selectedCert.issuer}</span>
                    <span aria-hidden="true">·</span>
                    <span>{selectedCert.issueDate}</span>
                    {selectedCert.grade && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="text-[#D4AF37] font-semibold">{selectedCert.grade}</span>
                      </>
                    )}
                  </div>
                </div>
              </div>

              {/* Toolbar Controls */}
              <div className="flex items-center gap-2">
                <button
                  onClick={handleZoomIn}
                  className="p-2 text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors"
                  title="Zoom In (+)"
                >
                  <ZoomIn className="w-4 h-4" />
                </button>
                <button
                  onClick={handleZoomOut}
                  className="p-2 text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors"
                  title="Zoom Out (-)"
                >
                  <ZoomOut className="w-4 h-4" />
                </button>
                <button
                  onClick={handleRotate}
                  className="p-2 text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors"
                  title="Rotate (R)"
                >
                  <RotateCw className="w-4 h-4" />
                </button>
                <button
                  onClick={handleResetZoom}
                  className="px-2.5 py-1.5 text-xs text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors"
                  title="Reset Zoom"
                >
                  100%
                </button>
                
                <a
                  href={selectedCert.imageUrl}
                  download={`${selectedCert.title.replace(/\s+/g, '_')}_Muhammad_Bilal_Shah.png`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors ml-2"
                  title="Download Image"
                >
                  <Download className="w-4 h-4 text-[#D4AF37]" />
                </a>

                <button
                  onClick={closeLightbox}
                  className="p-2 text-slate-300 hover:text-rose-400 bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors ml-4"
                  title="Close (ESC)"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Lightbox Center Interactive Viewport */}
            <div className="flex-1 flex items-center justify-center p-4 sm:p-8 overflow-hidden relative">
              <div
                className="transition-transform duration-200 ease-out select-none max-w-5xl max-h-full flex items-center justify-center"
                style={{
                  transform: `scale(${zoomLevel}) rotate(${rotation}deg)`,
                }}
              >
                <img
                  src={selectedCert.imageUrl}
                  alt={selectedCert.title}
                  className="max-h-[80vh] w-auto max-w-full rounded-lg shadow-2xl border border-[#D4AF37]/40 object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Floating Helper Pill */}
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-[#0B192C]/80 backdrop-blur-md border border-slate-700 px-4 py-1.5 rounded-full text-xs text-slate-300 flex items-center gap-3 shadow-xl">
                <span>Zoom: {Math.round(zoomLevel * 100)}%</span>
                <span className="text-slate-600">|</span>
                <span>Rotation: {rotation}°</span>
                <span className="text-slate-600">|</span>
                <span className="text-slate-400">Use Esc to exit</span>
              </div>
            </div>

            {/* Lightbox Footer Details */}
            <div className="px-6 py-3 bg-[#081524] border-t border-slate-800 flex flex-wrap items-center justify-between text-xs text-slate-400">
              <div className="flex items-center gap-2">
                <span className="font-semibold text-white">Credential Verification:</span>
                <span className="font-mono text-[#D4AF37]">{selectedCert.credentialId || 'VERIFIED-DOC'}</span>
              </div>
              <div className="font-arabic text-slate-300 text-sm">
                {selectedCert.arabicTitle}
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
