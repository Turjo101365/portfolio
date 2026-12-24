import React, { useState, useEffect } from 'react';
import { Search, ArrowRight, ExternalLink } from 'lucide-react';
import { projects } from '../data/projects';
import { deployments } from '../data/deployments';
import { researchItems } from '../data/research';
import { Project } from '../types';
import { tr } from '../i18n';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProject: (project: Project) => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  onSelectProject,
}) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
        else setQuery('');
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const filteredProjects = projects.filter(
    (p) =>
      p.title.toLowerCase().includes(query.toLowerCase()) ||
      p.technologies.some((t) => t.toLowerCase().includes(query.toLowerCase())) ||
      p.tagline.toLowerCase().includes(query.toLowerCase())
  );

  const filteredDeployments = deployments.filter(
    (d) =>
      d.title.toLowerCase().includes(query.toLowerCase()) ||
      d.platform.toLowerCase().includes(query.toLowerCase())
  );

  const filteredResearch = researchItems.filter(
    (r) =>
      r.title.toLowerCase().includes(query.toLowerCase()) ||
      r.subtitle.toLowerCase().includes(query.toLowerCase()) ||
      r.venue.toLowerCase().includes(query.toLowerCase()) ||
      r.status.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-[120] flex items-start justify-center pt-20 px-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-150">
      <div className="absolute inset-0" onClick={onClose} />

      <div className="relative w-full max-w-2xl bg-night-2 border border-line shadow-2xl overflow-hidden flex flex-col max-h-[75vh]">
        <div className="flex items-center px-4 border-b border-line bg-night-3">
          <Search className="w-5 h-5 text-fog-3 shrink-0 ml-2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={tr('Search projects, technologies, deployments, research...')}
            className="w-full bg-transparent p-4 text-base text-fog placeholder:text-fog-3 focus:outline-none font-sans"
            autoFocus
          />
          <kbd className="hidden sm:inline-block border border-line bg-night-2 px-2 py-0.5 font-mono text-[10px] text-fog-3">
            ESC
          </kbd>
        </div>

        <div className="p-4 overflow-y-auto divide-y divide-line/60 space-y-4">
          {filteredProjects.length > 0 && (
            <div>
              <p className="label text-fog-3 text-[10px] mb-2 px-2">{tr('Featured Projects')}</p>
              <div className="space-y-1">
                {filteredProjects.map((project) => (
                  <button
                    key={project.id}
                    onClick={() => {
                      onSelectProject(project);
                      onClose();
                    }}
                    className="w-full text-left p-3 hover:bg-night-3 flex items-center justify-between group transition-colors"
                  >
                    <div>
                      <p className="font-tight text-base font-bold text-fog group-hover:text-ember-soft">
                        {project.title}
                      </p>
                      <p className="text-xs text-fog-3 line-clamp-1">{project.tagline}</p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-fog-3 group-hover:text-ember-soft group-hover:translate-x-1 transition-transform" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {filteredDeployments.length > 0 && (
            <div className="pt-2">
              <p className="label text-fog-3 text-[10px] mb-2 px-2">{tr('Live Deployments')}</p>
              <div className="space-y-1">
                {filteredDeployments.map((dep) => (
                  <a
                    key={dep.id}
                    href={dep.url}
                    target="_blank"
                    rel="noreferrer"
                    className="block p-3 hover:bg-night-3 flex items-center justify-between group transition-colors"
                  >
                    <div>
                      <p className="font-tight text-base font-bold text-fog group-hover:text-ember-soft">
                        {dep.title}
                      </p>
                      <p className="text-xs text-fog-3">{dep.platform} · {dep.status}</p>
                    </div>
                    <ExternalLink className="w-4 h-4 text-fog-3 group-hover:text-ember-soft" />
                  </a>
                ))}
              </div>
            </div>
          )}

          {filteredResearch.length > 0 && (
            <div className="pt-2">
              <p className="label text-fog-3 text-[10px] mb-2 px-2">{tr('Research & Publications')}</p>
              <div className="space-y-1">
                {filteredResearch.map((res) => (
                  <button
                    key={res.id}
                    onClick={() => {
                      onClose();
                      const el = document.getElementById('research');
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="w-full text-left p-3 hover:bg-night-3 flex items-center justify-between group transition-colors"
                  >
                    <div>
                      <div className="flex items-center gap-2 mb-0.5">
                        <span className="label bg-[#22201f] text-[#f87171] px-1.5 py-0.5 text-[10px] font-mono border border-[#2b2927]">
                          {res.status}
                        </span>
                        <span className="text-[10px] text-fog-3 font-mono">{res.venue}</span>
                      </div>
                      <p className="font-tight text-sm font-bold text-fog group-hover:text-[#f87171]">
                        {res.title}
                      </p>
                      <p className="text-xs text-fog-3 line-clamp-1">{res.subtitle}</p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-fog-3 group-hover:text-[#f87171] group-hover:translate-x-1 transition-transform shrink-0 ml-2" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {filteredProjects.length === 0 && filteredDeployments.length === 0 && filteredResearch.length === 0 && (
            <div className="text-center py-12 text-fog-3">
              <p className="text-sm">{tr('No matches found for "')}{query}&quot;</p>
            </div>
          )}
        </div>

        <div className="px-4 py-2.5 bg-night-3 border-t border-line text-xs font-mono text-fog-3 flex items-center justify-between">
          <span>{tr('Search portfolio items')}</span>
          <span>{tr('Press ESC to dismiss')}</span>
        </div>
      </div>
    </div>
  );
};
