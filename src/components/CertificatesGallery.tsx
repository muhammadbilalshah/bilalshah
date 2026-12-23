import React, { useState, useEffect } from 'react';
import {
  Award,
  Search,
  ZoomIn,
  ZoomOut,
  RotateCw,
  X,
  Upload,
  Download,
  Eye,
  RotateCcw,
} from 'lucide-react';
import { INITIAL_CERTIFICATES } from '../data/portfolioData';
import { CertificateCategory, CertificateItem } from '../types/portfolio';
import { useLanguage } from '../context/LanguageContext';
import { TRANSLATIONS } from '../data/translations';

export const CertificatesGallery: React.FC = () => {
  const { language } = useLanguage();
  const t = TRANSLATIONS[language].certificates;

  const [certificates, setCertificates] = useState<CertificateItem[]>(() => {
    try {
      const saved = localStorage.getItem('mbs_certificates_data');
      if (saved) return JSON.parse(saved);
    } catch {
      // fallback
    }
    return INITIAL_CERTIFICATES;
  });

  const [activeTab, setActiveTab] = useState<CertificateCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCert, setSelectedCert] = useState<CertificateItem | null>(null);
  const [zoomLevel, setZoomLevel] = useState<number>(1);
  const [rotation, setRotation] = useState<number>(0);
  const [editingCertId, setEditingCertId] = useState<string | null>(null);
  const [customImageUrl, setCustomImageUrl] = useState('');

  const saveCertificates = (newList: CertificateItem[]) => {
    setCertificates(newList);
    try {
      localStorage.setItem('mbs_certificates_data', JSON.stringify(newList));
    } catch (e) {
      console.warn('Storage quota exceeded for custom certificates', e);
    }
  };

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

  const handleZoomIn = () => setZoomLevel((prev) => Math.min(prev + 0.25, 3));
  const handleZoomOut = () => setZoomLevel((prev) => Math.max(prev - 0.25, 0.5));
  const handleResetZoom = () => {
    setZoomLevel(1);
    setRotation(0);
  };
  const handleRotate = () => setRotation((prev) => (prev + 90) % 360);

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

  const handleFileReplacement = (certId: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      const dataUrl = event.target?.result as string;
      const updated = certificates.map((c) => (c.id === certId ? { ...c, imageUrl: dataUrl } : c));
      saveCertificates(updated);
      if (selectedCert?.id === certId) setSelectedCert({ ...selectedCert, imageUrl: dataUrl });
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
    { key: 'university', label: t.universityTab, count: certificates.filter((c) => c.category === 'university').length },
    { key: 'kanzul_madaris', label: t.kanzulMadarisTab, count: certificates.filter((c) => c.category === 'kanzul_madaris').length },
    { key: 'digiskills', label: t.digiskillsTab, count: certificates.filter((c) => c.category === 'digiskills').length },
    { key: 'experience', label: t.experienceTab, count: certificates.filter((c) => c.category === 'experience').length },
  ];

  return (
    <section
      id="certificates"
      className="py-20 bg-[#f3f4f6] dark:bg-[#191a1f] border-t border-slate-200/70 dark:border-white/10 transition-colors duration-200"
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
        </div>

        {/* Filter Bar & Search */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10 pb-5 border-b border-slate-200 dark:border-white/10">
          <div className="flex flex-wrap items-center gap-1 p-1 bg-white dark:bg-[#252730] border border-slate-200/80 dark:border-white/10 rounded-lg w-full md:w-auto">
            {categoryTabs.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-all whitespace-nowrap cursor-pointer ${
                  activeTab === tab.key
                    ? 'bg-[#108ce4] text-white shadow-sm'
                    : 'text-[#444b51] dark:text-slate-300 hover:text-[#108ce4]'
                }`}
              >
                {tab.label} ({tab.count})
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-64">
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder={t.searchPlaceholder}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-2 bg-white dark:bg-[#252730] border border-slate-200 dark:border-white/10 rounded-lg text-xs text-[#10171f] dark:text-white placeholder-slate-400 focus:outline-none focus:border-[#108ce4]"
            />
          </div>
        </div>

        {/* Certificates Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filteredCertificates.map((cert) => (
            <div
              key={cert.id}
              className="rounded-xl bg-white dark:bg-[#141519] border border-slate-200/80 dark:border-white/10 hover:border-[#108ce4] hover:shadow-lg transition-all duration-200 overflow-hidden flex flex-col justify-between group"
            >
              <div
                onClick={() => openLightbox(cert)}
                className="relative aspect-[4/3] bg-[#0B192C] overflow-hidden cursor-pointer group/img"
              >
                <img
                  src={cert.imageUrl}
                  alt={cert.title}
                  className="w-full h-full object-cover group-hover/img:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/45 opacity-0 group-hover/img:opacity-100 transition-opacity duration-200 flex items-center justify-center">
                  <span className="px-3.5 py-2 rounded-lg bg-[#108ce4] text-white font-semibold shadow-lg inline-flex items-center gap-1.5 text-xs">
                    <Eye className="w-4 h-4" />
                    <span>{t.viewScan}</span>
                  </span>
                </div>
              </div>

              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 text-[11px] mb-1">
                    <span className="text-[#108ce4] font-semibold truncate">{cert.issuer}</span>
                    {cert.grade && (
                      <span className="text-[#235088] dark:text-[#d4af37] font-semibold shrink-0">
                        {cert.grade}
                      </span>
                    )}
                  </div>
                  <h3
                    onClick={() => openLightbox(cert)}
                    className="text-sm font-bold text-[#10171f] dark:text-white group-hover:text-[#108ce4] transition-colors leading-snug cursor-pointer mb-1.5"
                  >
                    {cert.title}
                  </h3>
                  <p className="text-xs text-[#606060] dark:text-[#9a9a9a] line-clamp-2 leading-relaxed mb-4">
                    {cert.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-200/80 dark:border-white/10 flex items-center justify-between gap-2">
                  <span className="text-[11px] text-[#606060] dark:text-[#9a9a9a] tabular-nums">
                    {cert.issueDate}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => setEditingCertId(cert.id)}
                      className="px-2 py-1 text-[11px] font-medium text-[#444b51] dark:text-slate-300 hover:text-[#108ce4] bg-[#f3f4f6] dark:bg-[#252730] rounded transition-colors inline-flex items-center gap-1 cursor-pointer"
                    >
                      <Upload className="w-3 h-3" />
                      <span>{t.replaceBtn}</span>
                    </button>
                    <button
                      onClick={() => openLightbox(cert)}
                      className="px-2.5 py-1 text-[11px] font-semibold text-white bg-[#108ce4] hover:bg-[#0056bd] rounded transition-colors inline-flex items-center gap-1 cursor-pointer"
                    >
                      <ZoomIn className="w-3 h-3" />
                      <span>{t.zoomBtn}</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Upload / Replace Modal */}
        {editingCertId && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
            <div className="bg-white dark:bg-[#191a1f] border border-slate-200 dark:border-white/15 rounded-2xl w-full max-w-md shadow-2xl p-6">
              <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-white/10 mb-4">
                <h4 className="text-sm font-bold text-[#10171f] dark:text-white flex items-center gap-2">
                  <Upload className="w-4 h-4 text-[#108ce4]" />
                  <span>Update Certificate Scan</span>
                </h4>
                <button
                  onClick={() => setEditingCertId(null)}
                  className="p-1 text-slate-400 hover:text-[#10171f] dark:hover:text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <p className="text-xs text-[#606060] dark:text-[#9a9a9a] mb-4">
                Insert your actual scanned document, diploma, or certificate. Saved locally in your browser.
              </p>

              <label className="flex flex-col items-center justify-center gap-2 p-5 bg-[#f3f4f6] dark:bg-[#252730] border border-dashed border-[#108ce4]/60 rounded-xl cursor-pointer hover:border-[#108ce4] transition-colors mb-4">
                <Upload className="w-5 h-5 text-[#108ce4]" />
                <span className="text-xs font-semibold text-[#10171f] dark:text-white">
                  Select Scanned File (JPG, PNG)
                </span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleFileReplacement(editingCertId, e)}
                  className="hidden"
                />
              </label>

              <div className="space-y-2 mb-6">
                <label className="block text-xs font-semibold text-[#444b51] dark:text-slate-300">
                  Or paste direct image URL:
                </label>
                <div className="flex gap-2">
                  <input
                    type="url"
                    placeholder="https://example.com/sanad.jpg"
                    value={customImageUrl}
                    onChange={(e) => setCustomImageUrl(e.target.value)}
                    className="flex-1 px-3 py-2 bg-[#f3f4f6] dark:bg-[#252730] border border-slate-200 dark:border-white/10 rounded-lg text-xs text-[#10171f] dark:text-white focus:outline-none focus:border-[#108ce4]"
                  />
                  <button
                    onClick={() => handleUrlReplacement(editingCertId)}
                    className="px-3.5 py-2 text-xs font-bold text-white bg-[#108ce4] hover:bg-[#0056bd] rounded-lg cursor-pointer"
                  >
                    Apply
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-slate-200 dark:border-white/10">
                <button
                  onClick={() => handleResetToDefault(editingCertId)}
                  className="text-xs text-[#606060] hover:text-[#108ce4] flex items-center gap-1 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Reset to Default
                </button>
                <button
                  onClick={() => setEditingCertId(null)}
                  className="px-4 py-1.5 text-xs font-semibold text-[#444b51] dark:text-slate-300 cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Fullscreen Lightbox */}
        {selectedCert && (
          <div className="fixed inset-0 z-50 flex flex-col bg-black/92 backdrop-blur-lg">
            <div className="flex items-center justify-between px-6 py-4 bg-[#141519] border-b border-white/10 shrink-0">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 rounded-lg bg-[#108ce4] flex items-center justify-center text-white shrink-0">
                  <Award className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-sm font-bold text-white truncate">
                    {selectedCert.title}
                  </h3>
                  <div className="flex items-center gap-2 text-xs text-slate-400">
                    <span>{selectedCert.issuer}</span>
                    <span aria-hidden="true">·</span>
                    <span>{selectedCert.issueDate}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button onClick={handleZoomIn} className="p-2 text-slate-200 bg-white/10 hover:bg-white/20 rounded-lg cursor-pointer" title="Zoom In">
                  <ZoomIn className="w-4 h-4" />
                </button>
                <button onClick={handleZoomOut} className="p-2 text-slate-200 bg-white/10 hover:bg-white/20 rounded-lg cursor-pointer" title="Zoom Out">
                  <ZoomOut className="w-4 h-4" />
                </button>
                <button onClick={handleRotate} className="p-2 text-slate-200 bg-white/10 hover:bg-white/20 rounded-lg cursor-pointer" title="Rotate">
                  <RotateCw className="w-4 h-4" />
                </button>
                <button onClick={handleResetZoom} className="px-2.5 py-1.5 text-xs text-slate-200 bg-white/10 hover:bg-white/20 rounded-lg cursor-pointer">
                  100%
                </button>
                <a
                  href={selectedCert.imageUrl}
                  download={`${selectedCert.title.replace(/\s+/g, '_')}.png`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 text-white bg-[#108ce4] hover:bg-[#0056bd] rounded-lg"
                  title="Download"
                >
                  <Download className="w-4 h-4" />
                </a>
                <button
                  onClick={closeLightbox}
                  className="p-2 text-white bg-[#DD303E] hover:bg-[#c12432] rounded-lg ml-2 cursor-pointer"
                  title="Close (ESC)"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="flex-1 flex items-center justify-center p-4 sm:p-8 overflow-hidden relative">
              <div
                className="transition-transform duration-200 ease-out select-none max-w-5xl max-h-full flex items-center justify-center"
                style={{ transform: `scale(${zoomLevel}) rotate(${rotation}deg)` }}
              >
                <img
                  src={selectedCert.imageUrl}
                  alt={selectedCert.title}
                  className="max-h-[78vh] w-auto max-w-full rounded-lg shadow-2xl object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
