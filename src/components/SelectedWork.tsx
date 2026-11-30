import React from 'react';
import { Project } from '../types';
import { ProjectCard } from './ProjectCard';
import { SectionHeading } from './fx/SectionHeading';
import { Reveal } from './fx/Reveal';

interface SelectedWorkProps {
  projects: Project[];
  onOpenCaseStudy: (project: Project) => void;
}

export const SelectedWork: React.FC<SelectedWorkProps> = ({ projects, onOpenCaseStudy }) => {
  return (
    <section id="work" className="relative py-16 sm:py-24">
      <SectionHeading
        index="01"
        title="Selected work"
        aside={<p className="label text-ink-3">{projects.length} featured engineering systems</p>}
      />

      <div className="grid gap-6 lg:grid-cols-2">
        <Reveal className="lg:col-span-2" direction="scale">
          <ProjectCard
            project={projects[0]}
            onOpenCaseStudy={onOpenCaseStudy}
            isFeatured={true}
            index={0}
          />
        </Reveal>

        {projects.slice(1).map((project, i) => (
          <Reveal key={project.id} delay={(i % 2) * 0.12} direction={i % 2 ? 'left' : 'right'}>
            <ProjectCard
              project={project}
              onOpenCaseStudy={onOpenCaseStudy}
              isFeatured={false}
              index={i + 1}
            />
          </Reveal>
        ))}
      </div>
    </section>
  );
};
