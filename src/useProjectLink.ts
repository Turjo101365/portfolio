import { useCallback, useEffect, useState } from 'react';
import { projects } from './data/projects';
import { Project } from './types';

const fromUrl = () => {
  const id = new URLSearchParams(window.location.search).get('project');
  return projects.find((p) => p.id === id) ?? null;
};

/** The address that opens this project's case study. */
export const projectUrl = (p: Project | null) => {
  const url = new URL(window.location.href);
  if (p) url.searchParams.set('project', p.id);
  else url.searchParams.delete('project');
  return url;
};

/** The open case study, kept in the address as ?project=<id>: it can be shared, and Back closes it. */
export const useProjectLink = () => {
  const [project, setProject] = useState<Project | null>(fromUrl);

  useEffect(() => {
    const onPop = () => setProject(fromUrl());
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  useEffect(() => {
    if (!project) return;
    const before = document.title;
    document.title = `${project.title} · Tanmoy Chowdhury Turjo`;
    return () => {
      document.title = before;
    };
  }, [project]);

  const open = useCallback((p: Project | null) => {
    setProject(p);
    const url = projectUrl(p);
    if (url.href !== window.location.href) window.history.pushState(null, '', url);
  }, []);

  return [project, open] as const;
};
