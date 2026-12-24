import React, { useCallback, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Nav } from './components/dark/Nav';
import { Hero } from './components/dark/Hero';
import { Work } from './components/dark/Work';
import { Research } from './components/dark/Research';
import { Live } from './components/dark/Live';
import { BackgroundField } from './components/dark/BackgroundField';
import { Achievements } from './components/dark/Achievements';
import { Toolbox } from './components/dark/Toolbox';
import { Stats } from './components/dark/Stats';
import { About } from './components/dark/About';
import { Journey } from './components/dark/Journey';
import { Ribbon } from './components/dark/Ribbon';
import { ExpertiseStage, BeliefStage, WorkIntro, WordIntro } from './components/dark/Scenes';
import { GlassEdge } from './components/dark/Extras';
import { ProjectReel, ScrollStatement, CallToAction } from './components/dark/Showcase';
import { Contact, Footer } from './components/dark/Contact';
import { CaseStudyModal } from './components/CaseStudyModal';
import { CommandPalette } from './components/CommandPalette';
import { Preloader } from './components/fx/Preloader';
import { BackToTop } from './components/fx/BackToTop';
import { Cursor } from './components/dark/Cursor';
import { SmoothScroll } from './components/dark/SmoothScroll';
import { ClickSparks } from './components/fx/Motion';
import { useProjectLink } from './useProjectLink';
import { tr } from './i18n';

export const App: React.FC = () => {
  const [selectedProject, setSelectedProject] = useProjectLink();
  const closeProject = useCallback(() => setSelectedProject(null), [setSelectedProject]);
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <Preloader />
      <SmoothScroll />
      <div className="relative min-h-full overflow-x-clip bg-night font-sans text-fog selection:bg-ember selection:text-white">
        <BackgroundField />
        <Nav onOpenSearch={() => setSearchOpen(true)} />
        <main className="relative z-10">
          <Hero />
          <ProjectReel />
          <WordIntro word={tr('Path')} label={tr('The path so far')} />
          <Journey />
          <WordIntro word={tr('Tools')} label={tr('Toolbox')} />
          <Toolbox />
          <ExpertiseStage />
          <ScrollStatement label={tr('How I work')} text={tr('I build backends that hold under load, AI that knows its limits, and interfaces people actually use.')} accentWords={tr('load,limits,use').split(',')} />
          <WorkIntro />
          <Work onOpen={setSelectedProject} />
          <Ribbon words={[tr('Systems into reality'), tr('Ideas into interfaces'), tr('Built to be used'), tr('Shipped, not just sketched'), tr('Live on the web')]} />
          <WordIntro word={tr('Live')} label={tr('Live deployments')} />
          <Live />
          <WordIntro word={tr('Papers')} label={tr('Research')} />
          <Research />
          <BeliefStage />
          <Achievements />
          <Stats />
          <WordIntro word={tr('About')} label={tr('About me')} />
          <About />
          <Ribbon reverse words={[tr('Open to internships'), tr('Backend & AI systems'), tr('Research collaborations'), tr('Hackathon teams'), tr('Dhaka, Bangladesh')]} />
          <CallToAction />
          <WordIntro word={tr('Talk')} label={tr('Let\'s talk')} />
          <Contact />
        </main>
        <div className="relative z-10">
          <Footer />
        </div>

        <CaseStudyModal project={selectedProject} onClose={closeProject} onNavigate={setSelectedProject} />
        <CommandPalette
          isOpen={searchOpen}
          onClose={() => setSearchOpen(false)}
          onSelectProject={(p) => setSelectedProject(p)}
        />
        <GlassEdge />
        <BackToTop />
        <Cursor />
        <ClickSparks />
        <div aria-hidden="true" className="grain pointer-events-none fixed inset-0 z-[80] opacity-[0.05] mix-blend-overlay" />
      </div>
    </MotionConfig>
  );
};
