import type { ReactNode } from 'react';
import { ScrollToTop } from '@/components/common/ScrollToTop';
import { BackgroundEffects } from '@/components/layout/BackgroundEffects';
import { Footer } from '@/components/layout/Footer';
import { Navbar } from '@/components/layout/Navbar';
import { useActiveSection } from '@/hooks/useActiveSection';
import type { SectionId } from '@/types/portfolio';

const TRACKED_SECTIONS: SectionId[] = [
  'home',
  'about',
  'skills',
  'projects',
  'experience',
  'education',
  'soft-skills',
  'contact',
];

export interface MainLayoutProps {
  children: ReactNode;
}

export function MainLayout({ children }: MainLayoutProps) {
  const activeSection = useActiveSection(TRACKED_SECTIONS, 'home');

  return (
    <div className="relative flex min-h-screen flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-xl focus:bg-[#38BDF8] focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-[#080B16] focus:shadow-lg"
      >
        Skip to main content
      </a>

      <BackgroundEffects />
      <Navbar activeSection={activeSection} />

      <main id="main-content" className="relative flex-1 pt-[72px]">
        {children}
      </main>

      <Footer />
      <ScrollToTop />
    </div>
  );
}
