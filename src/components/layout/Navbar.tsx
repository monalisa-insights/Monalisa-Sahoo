import { useEffect, useRef, useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import resumePdf from '@/assets/resume/Monalisa_Sahoo_Resume.pdf';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { NAV_ITEMS } from '@/data/navigation';
import { PROFILE_DATA } from '@/data/profile';
import type { SectionId } from '@/types/portfolio';
import { cn } from '@/utils/cn';

export interface NavbarProps {
  activeSection?: SectionId;
}

export function Navbar({ activeSection = 'home' }: NavbarProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const navRef = useRef<HTMLElement | null>(null);
  const toggleButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 16);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!isMobileMenuOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMobileMenuOpen(false);
        toggleButtonRef.current?.focus();
      }
    };

    const handlePointerDown = (event: MouseEvent | TouchEvent) => {
      const target = event.target;
      if (navRef.current && target instanceof Node && !navRef.current.contains(target)) {
        setIsMobileMenuOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('touchstart', handlePointerDown, { passive: true });

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('touchstart', handlePointerDown);
    };
  }, [isMobileMenuOpen]);

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <header
      ref={navRef}
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        isScrolled
          ? 'border-b border-white/[0.1] bg-[#080B16]/85 shadow-[0_10px_32px_-12px_rgba(2,6,23,0.75)] backdrop-blur-xl'
          : 'border-b border-white/[0.06] bg-[#080B16]/60 backdrop-blur-lg'
      )}
    >
      <Container>
        <div className="flex h-[72px] items-center justify-between gap-4">
          {/* Brand Logo / Name */}
          <a
            href="#home"
            onClick={closeMobileMenu}
            className="group inline-flex min-h-[44px] min-w-0 items-center gap-2.5 rounded-lg pr-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8]"
          >
            <span
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/[0.14] bg-gradient-to-br from-[#7C83FF]/25 to-[#38BDF8]/20 font-mono text-xs font-bold tracking-tight text-[#F8FAFC] shadow-[0_4px_16px_-4px_rgba(124,131,255,0.45)] transition-transform duration-200 group-hover:scale-105 motion-reduce:group-hover:scale-100"
              aria-hidden="true"
            >
              MS
            </span>
            <span className="truncate text-base font-semibold tracking-tight text-[#F8FAFC] sm:text-[17px]">
              {PROFILE_DATA.name}
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 lg:flex"
          >
            <ul className="flex items-center gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      aria-current={isActive ? 'location' : undefined}
                      className={cn(
                        'group relative inline-flex min-h-[44px] items-center px-2.5 py-2 text-sm font-medium transition-colors duration-200 rounded-lg xl:px-3',
                        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8]',
                        isActive
                          ? 'text-[#F8FAFC]'
                          : 'text-[#B8C2D6] hover:text-[#F8FAFC]'
                      )}
                    >
                      <span>{item.label}</span>
                      <span
                        aria-hidden="true"
                        className={cn(
                          'absolute right-2.5 bottom-1.5 left-2.5 h-0.5 origin-left rounded-full bg-gradient-to-r from-[#7C83FF] to-[#38BDF8] transition-transform duration-200 xl:right-3 xl:left-3',
                          isActive
                            ? 'scale-x-100 opacity-100'
                            : 'scale-x-0 opacity-0 group-hover:scale-x-100 group-hover:opacity-80'
                        )}
                      />
                    </a>
                  </li>
                );
              })}
            </ul>

            <div className="ml-2 pl-2.5 border-l border-white/[0.1] xl:ml-3 xl:pl-3">
              <Button
                href={resumePdf}
                download={PROFILE_DATA.resumeFileName}
                variant="secondary"
                size="sm"
                leftIcon={<Download className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />}
              >
                Resume
              </Button>
            </div>
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            ref={toggleButtonRef}
            type="button"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/[0.12] bg-white/[0.05] text-[#F8FAFC] transition-colors duration-200 hover:border-[#38BDF8]/40 hover:bg-white/[0.1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8] lg:hidden cursor-pointer"
          >
            {isMobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </Container>

      {/* Mobile Navigation Drawer */}
      <div
        id="mobile-navigation"
        aria-hidden={!isMobileMenuOpen}
        className={cn(
          'grid max-h-[calc(100dvh-72px)] overflow-y-auto transition-[grid-template-rows,opacity] duration-250 ease-out lg:hidden',
          isMobileMenuOpen
            ? 'grid-rows-[1fr] border-t border-white/[0.08] bg-[#080B16]/95 opacity-100 backdrop-blur-xl'
            : 'pointer-events-none grid-rows-[0fr] opacity-0'
        )}
      >
        <div className="overflow-hidden">
          <Container className="py-4">
            <nav aria-label="Mobile navigation">
              <ul className="flex flex-col gap-1">
                {NAV_ITEMS.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <li key={item.id}>
                      <a
                        href={item.href}
                        tabIndex={isMobileMenuOpen ? 0 : -1}
                        onClick={closeMobileMenu}
                        aria-current={isActive ? 'location' : undefined}
                        className={cn(
                          'flex min-h-[44px] items-center justify-between rounded-xl px-4 py-2.5 text-[15px] font-medium transition-colors duration-200',
                          'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8]',
                          isActive
                            ? 'border border-[#7C83FF]/30 bg-white/[0.08] text-[#F8FAFC]'
                            : 'text-[#B8C2D6] hover:bg-white/[0.05] hover:text-[#F8FAFC]'
                        )}
                      >
                        <span>{item.label}</span>
                        {isActive ? (
                          <span
                            className="h-2 w-2 rounded-full bg-gradient-to-r from-[#7C83FF] to-[#38BDF8]"
                            aria-hidden="true"
                          />
                        ) : null}
                      </a>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-4 pt-4 border-t border-white/[0.08]">
                <Button
                  href={resumePdf}
                  download={PROFILE_DATA.resumeFileName}
                  variant="primary"
                  size="md"
                  fullWidth
                  tabIndex={isMobileMenuOpen ? 0 : -1}
                  onClick={closeMobileMenu}
                  leftIcon={<Download className="h-4 w-4" aria-hidden="true" />}
                >
                  Download Resume
                </Button>
              </div>
            </nav>
          </Container>
        </div>
      </div>
    </header>
  );
}
