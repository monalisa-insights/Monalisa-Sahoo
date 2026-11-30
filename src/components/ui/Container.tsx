import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';

export interface ContainerProps {
  children: ReactNode;
  className?: string;
  as?: 'div' | 'section' | 'header' | 'footer' | 'main' | 'nav';
  size?: 'default' | 'narrow' | 'wide';
}

const SIZE_CLASSES: Record<NonNullable<ContainerProps['size']>, string> = {
  narrow: 'max-w-[960px]',
  default: 'max-w-[1240px]',
  wide: 'max-w-[1360px]',
};

export function Container({
  children,
  className,
  as: Component = 'div',
  size = 'default',
}: ContainerProps) {
  return (
    <Component
      className={cn(
        'mx-auto w-full min-w-0 px-4 sm:px-6 md:px-8 lg:px-12 xl:px-14',
        SIZE_CLASSES[size],
        className
      )}
    >
      {children}
    </Component>
  );
}
