import { cn } from '@/utils/cn';

export interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  highlight?: string;
  subtitle?: string;
  align?: 'left' | 'center';
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  highlight,
  subtitle,
  align = 'left',
  className,
}: SectionHeadingProps) {
  const isCentered = align === 'center';

  return (
    <div
      className={cn(
        'mb-10 sm:mb-12',
        isCentered ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl text-left',
        className
      )}
    >
      {eyebrow ? (
        <div
          className={cn(
            'mb-3 inline-flex items-center gap-2 rounded-full border border-white/[0.12] bg-white/[0.04] px-3.5 py-1 font-mono text-xs font-medium tracking-wider text-[#38BDF8] uppercase',
            isCentered && 'mx-auto'
          )}
        >
          <span
            className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-[#7C83FF] to-[#38BDF8]"
            aria-hidden="true"
          />
          <span>{eyebrow}</span>
        </div>
      ) : null}

      <h2 className="text-section-title font-bold text-[#F8FAFC]">
        {title}
        {highlight ? (
          <>
            {' '}
            <span className="gradient-text-primary">{highlight}</span>
          </>
        ) : null}
      </h2>

      {subtitle ? (
        <p
          className={cn(
            'mt-3 text-sm leading-relaxed text-[#B8C2D6] sm:text-base',
            isCentered && 'mx-auto'
          )}
        >
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
