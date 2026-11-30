import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '@/utils/cn';

export interface GlassCardProps extends HTMLAttributes<HTMLElement> {
  children: ReactNode;
  className?: string;
  hoverable?: boolean;
  padding?: 'none' | 'sm' | 'md' | 'lg';
  as?: 'div' | 'article' | 'section' | 'li';
}

const PADDING_CLASSES: Record<NonNullable<GlassCardProps['padding']>, string> = {
  none: 'p-0',
  sm: 'p-4 sm:p-5',
  md: 'p-4 sm:p-6 lg:p-7',
  lg: 'p-5 sm:p-7 lg:p-9',
};

export function GlassCard({
  children,
  className,
  hoverable = false,
  padding = 'md',
  as: Component = 'div',
  ...rest
}: GlassCardProps) {
  return (
    <Component
      className={cn(
        'glass-surface relative min-w-0 overflow-hidden rounded-2xl',
        'before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-white/20 before:to-transparent',
        hoverable &&
          'glass-surface-hover hover:-translate-y-1 motion-reduce:hover:translate-y-0',
        PADDING_CLASSES[padding],
        className
      )}
      {...rest}
    >
      {children}
    </Component>
  );
}
