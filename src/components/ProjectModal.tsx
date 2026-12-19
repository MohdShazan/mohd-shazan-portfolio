import { useEffect, useState } from 'react';
import { CheckCircle2, Image as ImageIcon, Layers, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';
import { ActionPill } from './ActionPill';
import { GitHubIcon } from './BrandIcons';
import { ProjectVisual } from './ProjectVisual';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [viewMode, setViewMode] = useState<'overview' | 'screenshot'>('overview');

  useEffect(() => {
    setViewMode('overview');
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/82 p-3 sm:p-6 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92svh] w-full max-w-2xl flex-col overflow-hidden rounded-[26px] border border-[#262626] bg-[#141414] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] px-5 py-4 sm:px-7">
          <div className="min-w-0">
            <div className="flex items-center gap-2 font-mono text-[11px] text-[#FF6A2B] tabular-nums">
              <span>{project.index}</span>
              <span aria-hidden="true" className="text-[#525252]">
                /
              </span>
              <span className="truncate text-[#A3A3A0]">{project.repoSlug}</span>
            </div>
            <h3 className="mt-1 text-[18px] sm:text-[20px] font-bold tracking-tight text-white">
              {project.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 text-[#A3A3A0] transition-colors hover:bg-white/10 hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="overflow-y-auto px-5 py-5 sm:px-7 sm:py-6 space-y-5">
          {project.visualKind !== 'gemspeak' && (
            <div className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-black/40 p-1">
              <button
                type="button"
                onClick={() => setViewMode('overview')}
                className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-full px-3.5 text-[12px] font-medium transition-colors cursor-pointer ${
                  viewMode === 'overview'
                    ? 'bg-white text-[#0A0A0A]'
                    : 'text-[#A3A3A0] hover:text-white'
                }`}
              >
                <Layers className="h-3.5 w-3.5" />
                <span>Architecture</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('screenshot')}
                className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-full px-3.5 text-[12px] font-medium transition-colors cursor-pointer ${
                  viewMode === 'screenshot'
                    ? 'bg-white text-[#0A0A0A]'
                    : 'text-[#A3A3A0] hover:text-white'
                }`}
              >
                <ImageIcon className="h-3.5 w-3.5" />
                <span>Repo Card</span>
              </button>
            </div>
          )}

          <div className="aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0E0E0E]">
            {viewMode === 'screenshot' || project.visualKind === 'gemspeak' ? (
              <img
                src={project.attachedScreenshot}
                alt={`${project.title} preview`}
                referrerPolicy="no-referrer"
                className="h-full w-full object-contain bg-white/95"
                style={
                  project.visualKind === 'gemspeak'
                    ? { objectFit: 'cover', backgroundColor: '#101010' }
                    : undefined
                }
              />
            ) : (
              <ProjectVisual project={project} />
            )}
          </div>

          <p className="text-[15px] leading-relaxed text-[#D4D4D1]">{project.description}</p>

          <ul className="space-y-2.5">
            {project.details.map((detail) => (
              <li key={detail} className="flex items-start gap-2.5 text-[14px] text-[#E5E5E3]">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FF6A2B]" aria-hidden="true" />
                <span>{detail}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap items-center gap-2 text-[13px] text-[#A3A3A0]">
            {project.tags.map((tag, i) => (
              <span key={tag} className="inline-flex items-center gap-2">
                {i > 0 && (
                  <span className="text-[#525252]" aria-hidden="true">
                    ·
                  </span>
                )}
                <span>{tag}</span>
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <ActionPill
              href={project.githubUrl}
              target="_blank"
              variant="primary"
              size="md"
              icon="custom"
              customIcon={<GitHubIcon className="h-4 w-4" />}
            >
              GitHub
            </ActionPill>
            <ActionPill
              href={project.demoUrl}
              target="_blank"
              variant="accent"
              size="md"
              icon="up-right"
            >
              Live Demo
            </ActionPill>
          </div>
        </div>
      </div>
    </div>
  );
}
