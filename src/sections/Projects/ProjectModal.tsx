import { useEffect, useRef } from 'react';
import { CheckCircle2, ExternalLink, Target, X } from 'lucide-react';
import { TechIcon } from '@/components/common/TechIcon';
import { Button } from '@/components/ui/Button';
import type { ProjectItem } from '@/types/portfolio';

export interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!project) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose, project]);

  if (!project) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#04060D]/80 p-3 backdrop-blur-md sm:p-6"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        className="glass-surface relative max-h-[88dvh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-[#0D1324]/95 p-5 shadow-2xl sm:p-8"
      >
        <div className="flex items-start justify-between gap-4 border-b border-white/[0.1] pb-4">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-xs font-semibold tracking-wider text-[#38BDF8]">
                PROJECT {project.number}
              </span>
              <span className="rounded-full border border-white/[0.1] bg-white/[0.05] px-2.5 py-0.5 text-xs text-[#B8C2D6]">
                {project.category}
              </span>
            </div>
            <h3
              id="project-modal-title"
              className="mt-2 text-xl font-bold text-[#F8FAFC] sm:text-2xl"
            >
              {project.title}
            </h3>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close project case study"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/[0.12] bg-white/[0.05] text-[#B8C2D6] transition-colors duration-200 hover:border-[#38BDF8]/45 hover:bg-white/[0.1] hover:text-[#F8FAFC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8] cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-6 space-y-6">
          {/* Overview */}
          <div>
            <h4 className="font-mono text-xs font-semibold tracking-wider text-[#38BDF8] uppercase">
              Project Overview
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-[#B8C2D6] sm:text-base">
              {project.shortDescription}
            </p>
          </div>

          {/* Analytical Objective */}
          <div className="rounded-xl border border-white/[0.09] bg-white/[0.03] p-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#F8FAFC]">
              <Target className="h-4 w-4 text-[#7C83FF]" aria-hidden="true" />
              <h4>Analytical Objective</h4>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-[#B8C2D6]">
              {project.analyticalObjective}
            </p>
          </div>

          {/* Tools & Technologies */}
          <div>
            <h4 className="font-mono text-xs font-semibold tracking-wider text-[#38BDF8] uppercase">
              Tools &amp; Technologies
            </h4>
            <ul className="mt-3 flex flex-wrap gap-2.5">
              {project.technologies.map((techKey, idx) => (
                <li
                  key={techKey}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/[0.1] bg-white/[0.04] px-3 py-2 text-xs font-medium text-[#F8FAFC] sm:text-sm"
                >
                  <TechIcon iconKey={techKey} className="h-4 w-4" />
                  <span>{project.technologyLabels[idx]}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Key Contributions */}
          <div>
            <h4 className="font-mono text-xs font-semibold tracking-wider text-[#38BDF8] uppercase">
              Key Contributions &amp; Analysis Scope
            </h4>
            <ul className="mt-3 space-y-2.5">
              {project.keyContributions.map((contribution) => (
                <li
                  key={contribution}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-[#B8C2D6]"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#38BDF8]"
                    aria-hidden="true"
                  />
                  <span>{contribution}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Case Study Focus */}
          <div className="rounded-xl border border-white/[0.08] bg-[#080B16]/70 p-4">
            <h4 className="font-mono text-xs font-semibold tracking-wider text-[#A78BFA] uppercase">
              Deliverable Focus
            </h4>
            <p className="mt-1.5 text-sm leading-relaxed text-[#B8C2D6]">
              {project.recommendedPresentation}
            </p>
          </div>
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-end gap-3 border-t border-white/[0.1] pt-5">
          {project.githubUrl ? (
            <Button
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="secondary"
              size="sm"
              rightIcon={<ExternalLink className="h-4 w-4" aria-hidden="true" />}
            >
              View Repository
            </Button>
          ) : null}
          <Button variant="primary" size="sm" onClick={onClose}>
            Close
          </Button>
        </div>
      </div>
    </div>
  );
}
