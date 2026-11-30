import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '@/utils/cn';

type ButtonVariant = 'primary' | 'secondary' | 'ghost';
type ButtonSize = 'sm' | 'md' | 'lg';

interface BaseButtonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  fullWidth?: boolean;
  className?: string;
  children: ReactNode;
}

type ButtonAsButton = BaseButtonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof BaseButtonProps> & {
    href?: undefined;
  };

type ButtonAsAnchor = BaseButtonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof BaseButtonProps> & {
    href: string;
  };

export type ButtonProps = ButtonAsButton | ButtonAsAnchor;

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-gradient-to-r from-[#7C83FF] to-[#38BDF8] text-[#080B16] font-semibold shadow-[0_10px_28px_-10px_rgba(124,131,255,0.6)] hover:brightness-110 hover:shadow-[0_14px_34px_-10px_rgba(56,189,248,0.65)]',
  secondary:
    'bg-white/[0.06] border border-white/[0.14] text-[#F8FAFC] font-medium backdrop-blur-md hover:bg-white/[0.11] hover:border-[#38BDF8]/45 hover:shadow-[0_12px_28px_-12px_rgba(56,189,248,0.28)]',
  ghost:
    'bg-transparent text-[#B8C2D6] font-medium hover:bg-white/[0.06] hover:text-[#F8FAFC]',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'min-h-[44px] lg:min-h-[40px] px-4 py-2 text-sm gap-2',
  md: 'min-h-[44px] px-5 py-2.5 text-sm sm:text-[15px] gap-2.5',
  lg: 'min-h-[48px] px-6 py-3 text-[15px] sm:text-base gap-2.5',
};

const BASE_CLASSES =
  'inline-flex items-center justify-center rounded-xl text-center leading-snug transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 motion-reduce:hover:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8] disabled:pointer-events-none disabled:opacity-50 cursor-pointer select-none sm:whitespace-nowrap';

export function Button({
  variant = 'primary',
  size = 'md',
  leftIcon,
  rightIcon,
  fullWidth = false,
  className,
  children,
  ...props
}: ButtonProps) {
  const classes = cn(
    BASE_CLASSES,
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    fullWidth && 'w-full',
    className
  );

  const content = (
    <>
      {leftIcon ? <span className="inline-flex shrink-0">{leftIcon}</span> : null}
      <span>{children}</span>
      {rightIcon ? <span className="inline-flex shrink-0">{rightIcon}</span> : null}
    </>
  );

  if ('href' in props && props.href !== undefined) {
    const { href, ...anchorProps } = props;
    return (
      <a href={href} className={classes} {...anchorProps}>
        {content}
      </a>
    );
  }

  const buttonProps = props as Omit<ButtonAsButton, keyof BaseButtonProps>;
  return (
    <button type={buttonProps.type ?? 'button'} className={classes} {...buttonProps}>
      {content}
    </button>
  );
}
