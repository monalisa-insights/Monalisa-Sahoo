import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { cn } from '@/utils/cn';

export interface ScrollToTopProps {
  threshold?: number;
}

export function ScrollToTop({ threshold = 360 }: ScrollToTopProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > threshold);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [threshold]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Scroll back to top"
      aria-hidden={!isVisible}
      tabIndex={isVisible ? 0 : -1}
      className={cn(
        'fixed right-4 bottom-5 z-40 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/[0.14] bg-[#0D1324]/85 text-[#F8FAFC] shadow-[0_12px_28px_-8px_rgba(2,6,23,0.8)] backdrop-blur-xl transition-all duration-200 sm:right-6 sm:bottom-6',
        'hover:-translate-y-0.5 hover:border-[#38BDF8]/50 hover:bg-[#0D1324] hover:text-[#38BDF8] motion-reduce:hover:translate-y-0',
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8] cursor-pointer',
        isVisible
          ? 'translate-y-0 opacity-100'
          : 'pointer-events-none translate-y-3 opacity-0'
      )}
    >
      <ArrowUp className="h-5 w-5" aria-hidden="true" />
    </button>
  );
}
