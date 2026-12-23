import React, { useState } from 'react';
import { LanguageProvider } from './context/LanguageContext';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ExpertiseSection } from './components/ExpertiseSection';
import { ExperienceSection } from './components/ExperienceSection';
import { EducationSection } from './components/EducationSection';
import { CertificatesGallery } from './components/CertificatesGallery';
import { KanzulArabiShowcase } from './components/KanzulArabiShowcase';
import { AzanTracksuitsSection } from './components/AzanTracksuitsSection';
import { LanguagesSkillsSection } from './components/LanguagesSkillsSection';
import { ContactSection } from './components/ContactSection';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { ResumeModal } from './components/ResumeModal';

export default function App() {
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);

  return (
    <LanguageProvider>
      <div className="min-h-screen bg-[#0B192C] text-[#F8FAFC] flex flex-col font-sans selection:bg-[#D4AF37]/30 selection:text-[#F8FAFC]">
        {/* Navigation Top Bar */}
        <Navbar onOpenResume={() => setIsResumeModalOpen(true)} />

      {/* Main Content Area */}
      <main className="flex-1">
        {/* 1. Hero Section (Centerpiece Profile Photo & Golden Frame) */}
        <HeroSection />

        {/* 2. About Me Section (Exact Biography & Milestone Highlights) */}
        <AboutSection />

        {/* 3. Core Areas of Expertise (8 Modern Pillars) */}
        <ExpertiseSection />

        {/* 4. Professional Experience (Vertical Timeline) */}
        <ExperienceSection />

        {/* 5. Education & Academic Qualifications + Featured Lecture */}
        <EducationSection />

        {/* 6. Academic Credentials, Degrees & Certifications Gallery (CRITICAL FEATURE with Lightbox & Upload) */}
        <CertificatesGallery />

        {/* 7. Featured Digital Initiative: Kanzul Arabi (کنز العربی) */}
        <KanzulArabiShowcase />

        {/* 8. International Apparel Venture: Azan Tracksuits */}
        <AzanTracksuitsSection />

        {/* 9. Languages & Scholarly Skills */}
        <LanguagesSkillsSection />

        {/* 9. Contact & Social Channels */}
        <ContactSection onOpenResume={() => setIsResumeModalOpen(true)} />
      </main>

      {/* Floating WhatsApp Chat Button */}
      <FloatingWhatsApp />

      {/* Printable Academic Curriculum Vitae (CV) Modal */}
      <ResumeModal
        isOpen={isResumeModalOpen}
        onClose={() => setIsResumeModalOpen(false)}
      />
    </div>
  </LanguageProvider>
  );
}
