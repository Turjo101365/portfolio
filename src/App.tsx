import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { SelectedWork } from './components/SelectedWork';
import { LiveDeployments } from './components/LiveDeployments';
import { ResearchSection } from './components/ResearchSection';
import { TechStackSection } from './components/TechStackSection';
import { AwardsSection } from './components/AwardsSection';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { CaseStudyModal } from './components/CaseStudyModal';
import { CommandPalette } from './components/CommandPalette';
import { projects } from './data/projects';
import { MotionConfig } from 'framer-motion';
import { Preloader } from './components/fx/Preloader';
import { CursorGlow } from './components/fx/CursorGlow';
import { BackToTop } from './components/fx/BackToTop';
import { Ticker } from './components/fx/Ticker';
import { SideDots } from './components/fx/SideDots';
import { Project } from './types';

export const App: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);

  const handleOpenContact = () => {
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
    <Preloader />
    <div className="relative isolate overflow-x-clip min-h-full flex flex-col bg-background text-ink font-sans selection:bg-crimson-wash selection:text-crimson">
      <CursorGlow />
      <div aria-hidden="true" className="grain pointer-events-none fixed inset-0 -z-10 opacity-[0.035]" />
      <Navbar
        onOpenSearch={() => setSearchOpen(true)}
        onOpenContact={handleOpenContact}
      />

      <main className="mx-auto w-full max-w-6xl px-6 flex-1">
        <Hero onOpenContact={handleOpenContact} />
        <Ticker />
        <SelectedWork
          projects={projects}
          onOpenCaseStudy={(proj) => setSelectedProject(proj)}
        />
        <LiveDeployments />
        <ResearchSection />
        <TechStackSection />
        <AwardsSection />
        <AboutSection />
        <ContactSection />
      </main>

      <Footer />

      {/* Case Study Slide-over Drawer */}
      <CaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      {/* Command Palette (⌘K) Spotlight Search */}
      <CommandPalette
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectProject={(proj) => setSelectedProject(proj)}
      />

      <BackToTop />
      <SideDots />
    </div>
    </MotionConfig>
  );
};
