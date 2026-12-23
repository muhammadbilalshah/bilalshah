import React, { useState } from 'react';
import { LanguageProvider } from './context/LanguageContext';
import { ThemeProvider } from './context/ThemeContext';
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
    <ThemeProvider>
      <LanguageProvider>
        <div className="min-h-screen bg-[#f3f4f6] dark:bg-[#141519] text-[#444b51] dark:text-slate-100 flex flex-col font-sans selection:bg-[#108ce4]/20 selection:text-[#10171f] dark:selection:text-white transition-colors duration-200">
          {/* Navigation Top Bar */}
          <Navbar onOpenResume={() => setIsResumeModalOpen(true)} />

          {/* Main Content Area — alternating white & slate bands matching ubaidraza.net */}
          <main className="flex-1">
            <HeroSection />
            <AboutSection />
            <ExpertiseSection />
            <ExperienceSection />
            <EducationSection />
            <CertificatesGallery />
            <KanzulArabiShowcase />
            <AzanTracksuitsSection />
            <LanguagesSkillsSection />
            <ContactSection onOpenResume={() => setIsResumeModalOpen(true)} />
          </main>

          {/* Floating Social & WhatsApp Action Stack */}
          <FloatingWhatsApp />

          {/* Printable Academic Curriculum Vitae (CV) Modal */}
          <ResumeModal
            isOpen={isResumeModalOpen}
            onClose={() => setIsResumeModalOpen(false)}
          />
        </div>
      </LanguageProvider>
    </ThemeProvider>
  );
}
