import { Mail } from 'lucide-react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa6';
import { SOCIAL_LINKS } from '@/data/profile';
import type { SocialLink } from '@/types/portfolio';
import { cn } from '@/utils/cn';

export interface SocialLinksProps {
  links?: SocialLink[];
  variant?: 'icon' | 'pill';
  size?: 'sm' | 'md';
  className?: string;
}

function renderSocialIcon(id: SocialLink['id']) {
  switch (id) {
    case 'linkedin':
      return <FaLinkedinIn className="h-4 w-4" aria-hidden="true" />;
    case 'github':
      return <FaGithub className="h-4 w-4" aria-hidden="true" />;
    case 'email':
      return <Mail className="h-4 w-4" aria-hidden="true" />;
  }
}

export function SocialLinks({
  links = SOCIAL_LINKS,
  variant = 'icon',
  size = 'md',
  className,
}: SocialLinksProps) {
  const isPill = variant === 'pill';

  return (
    <ul className={cn('flex flex-wrap items-center gap-3', className)}>
      {links.map((link) => (
        <li key={link.id}>
          <a
            href={link.href}
            target={link.external ? '_blank' : undefined}
            rel={link.external ? 'noopener noreferrer' : undefined}
            aria-label={link.label}
            className={cn(
              'inline-flex items-center justify-center rounded-xl border border-white/[0.12] bg-white/[0.05] text-[#B8C2D6] backdrop-blur-md transition-all duration-200',
              'hover:-translate-y-0.5 hover:border-[#38BDF8]/45 hover:bg-white/[0.1] hover:text-[#F8FAFC] hover:shadow-[0_10px_24px_-10px_rgba(56,189,248,0.35)]',
              'motion-reduce:hover:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8]',
              isPill
                ? 'min-h-[44px] gap-2 px-4 py-2 text-sm font-medium'
                : size === 'sm'
                  ? 'h-11 w-11'
                  : 'h-11 w-11 sm:h-12 sm:w-12'
            )}
          >
            {renderSocialIcon(link.id)}
            {isPill ? <span>{link.label}</span> : null}
          </a>
        </li>
      ))}
    </ul>
  );
}
