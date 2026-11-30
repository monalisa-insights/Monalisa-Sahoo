import { ArrowUpRight, ExternalLink } from 'lucide-react';
import { TechIcon } from '@/components/common/TechIcon';
import { Button } from '@/components/ui/Button';
import { GlassCard } from '@/components/ui/GlassCard';
import type { ProjectItem } from '@/types/portfolio';

export interface ProjectCardProps {
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
}

function ProjectVisualPreview({ project }: { project: ProjectItem }) {
  switch (project.id) {
    case 'gurgaon-real-estate':
      return (
        <svg viewBox="0 0 320 96" className="h-24 w-full" aria-hidden="true">
          <line x1="16" y1="80" x2="304" y2="80" stroke="rgba(255,255,255,0.12)" />
          <line x1="24" y1="16" x2="24" y2="80" stroke="rgba(255,255,255,0.12)" />
          {[
            [48, 66, 5],
            [76, 54, 4],
            [102, 58, 6],
            [132, 40, 5],
            [158, 44, 7],
            [188, 30, 5],
            [218, 36, 4],
            [246, 22, 6],
            [278, 26, 5],
          ].map(([cx, cy, r], idx) => (
            <circle
              key={idx}
              cx={cx}
              cy={cy}
              r={r}
              fill={idx % 2 === 0 ? '#38BDF8' : '#7C83FF'}
              fillOpacity="0.72"
            />
          ))}
          <path
            d="M 42 68 L 284 22"
            stroke="#A78BFA"
            strokeWidth="1.75"
            strokeDasharray="4 4"
          />
        </svg>
      );
    case 'flipkart-sales-dashboard':
      return (
        <svg viewBox="0 0 320 96" className="h-24 w-full" aria-hidden="true">
          {[36, 54, 44, 72, 62, 82, 68, 88].map((h, idx) => (
            <rect
              key={idx}
              x={24 + idx * 36}
              y={84 - h * 0.72}
              width="20"
              height={h * 0.72}
              rx="4"
              fill={idx % 2 === 0 ? '#7C83FF' : '#38BDF8'}
              fillOpacity="0.75"
            />
          ))}
        </svg>
      );
    case 'bank-loan-credit-risk':
      return (
        <svg viewBox="0 0 320 96" className="h-24 w-full" aria-hidden="true">
          <circle cx="72" cy="48" r="28" stroke="rgba(255,255,255,0.1)" strokeWidth="10" fill="none" />
          <circle
            cx="72"
            cy="48"
            r="28"
            stroke="#38BDF8"
            strokeWidth="10"
            strokeDasharray="115 176"
            strokeLinecap="round"
            fill="none"
          />
          <circle
            cx="72"
            cy="48"
            r="28"
            stroke="#A78BFA"
            strokeWidth="10"
            strokeDasharray="40 176"
            strokeDashoffset="-122"
            strokeLinecap="round"
            fill="none"
          />
          <rect x="132" y="26" width="152" height="10" rx="5" fill="rgba(56,189,248,0.45)" />
          <rect x="132" y="45" width="116" height="10" rx="5" fill="rgba(124,131,255,0.45)" />
          <rect x="132" y="64" width="84" height="10" rx="5" fill="rgba(167,139,250,0.45)" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 320 96" className="h-24 w-full" aria-hidden="true">
          <path
            d="M 20 72 Q 72 24, 124 52 T 228 34 T 300 44"
            fill="none"
            stroke="#38BDF8"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path
            d="M 20 56 Q 82 68, 138 38 T 242 56 T 300 26"
            fill="none"
            stroke="#7C83FF"
            strokeWidth="2"
            strokeLinecap="round"
            strokeOpacity="0.8"
          />
        </svg>
      );
  }
}

export function ProjectCard({ project, onSelect }: ProjectCardProps) {
  return (
    <GlassCard
      as="article"
      hoverable
      padding="md"
      className="group flex h-full flex-col justify-between"
    >
      <div>
        {/* Top Metadata */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-xs font-semibold tracking-wider text-[#38BDF8]">
            PROJECT {project.number}
          </span>
          <span className="rounded-full border border-white/[0.1] bg-white/[0.05] px-3 py-1 text-xs font-medium text-[#B8C2D6]">
            {project.category}
          </span>
        </div>

        {/* Stylized Abstract Composition (not a fake screenshot) */}
        <div className="mt-4 overflow-hidden rounded-xl border border-white/[0.08] bg-[#080B16]/75 p-3 transition-transform duration-300 group-hover:scale-[1.02] motion-reduce:group-hover:scale-100">
          <ProjectVisualPreview project={project} />
        </div>

        <h3 className="text-card-title mt-5 font-semibold text-[#F8FAFC]">
          {project.title}
        </h3>

        <p className="mt-2.5 text-sm leading-relaxed text-[#B8C2D6]">
          {project.shortDescription}
        </p>

        {/* Key Analytical Tasks */}
        <ul className="mt-4 space-y-1.5">
          {project.keyContributions.slice(0, 3).map((task) => (
            <li key={task} className="flex items-start gap-2 text-xs text-[#8491A8] sm:text-sm">
              <span
                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#7C83FF]"
                aria-hidden="true"
              />
              <span>{task}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Bottom Stack + Actions */}
      <div className="mt-6 border-t border-white/[0.08] pt-4">
        <ul className="flex flex-wrap gap-2" aria-label="Technologies used">
          {project.technologies.map((techKey, idx) => (
            <li
              key={techKey}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.09] bg-white/[0.04] px-2.5 py-1 text-xs font-medium text-[#F8FAFC]/90"
            >
              <TechIcon iconKey={techKey} className="h-3.5 w-3.5" />
              <span>{project.technologyLabels[idx]}</span>
            </li>
          ))}
        </ul>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          <Button
            variant="secondary"
            size="sm"
            onClick={() => onSelect(project)}
            rightIcon={
              <ArrowUpRight
                className="h-4 w-4 text-[#38BDF8] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0"
                aria-hidden="true"
              />
            }
          >
            View Case Study
          </Button>

          {project.githubUrl ? (
            <Button
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="ghost"
              size="sm"
              rightIcon={<ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />}
            >
              GitHub
            </Button>
          ) : null}
        </div>
      </div>
    </GlassCard>
  );
}
