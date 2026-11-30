import { Mail } from 'lucide-react';
import { SocialLinks } from '@/components/common/SocialLinks';
import { Container } from '@/components/ui/Container';
import { NAV_ITEMS } from '@/data/navigation';
import { PROFILE_DATA } from '@/data/profile';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/[0.1] bg-[#080B16]/75 backdrop-blur-xl">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#7C83FF]/45 to-transparent"
      />

      <Container className="py-10 sm:py-12">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-12 lg:items-start">
          {/* Identity */}
          <div className="min-w-0 lg:col-span-5">
            <a
              href="#home"
              className="inline-flex min-h-[44px] items-center gap-2.5 rounded-lg pr-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8]"
            >
              <span
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/[0.14] bg-gradient-to-br from-[#7C83FF]/25 to-[#38BDF8]/20 font-mono text-xs font-bold text-[#F8FAFC]"
                aria-hidden="true"
              >
                MS
              </span>
              <span className="text-base font-semibold text-[#F8FAFC]">
                {PROFILE_DATA.name}
              </span>
            </a>
            <p className="mt-1.5 text-sm font-medium text-[#38BDF8]">
              {PROFILE_DATA.title}
            </p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-[#8491A8]">
              {PROFILE_DATA.location}
            </p>
          </div>

          {/* Navigation Links */}
          <nav aria-label="Footer navigation" className="min-w-0 lg:col-span-4">
            <h2 className="font-mono text-xs font-semibold tracking-wider text-[#8491A8] uppercase">
              Navigation
            </h2>
            <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className="inline-flex min-h-[44px] min-w-[44px] items-center text-sm text-[#B8C2D6] transition-colors duration-200 hover:text-[#F8FAFC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8] rounded"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Direct Contact & Social Links */}
          <div className="min-w-0 sm:col-span-2 lg:col-span-3">
            <h2 className="font-mono text-xs font-semibold tracking-wider text-[#8491A8] uppercase">
              Connect
            </h2>
            <div className="mt-3">
              <SocialLinks size="sm" />
            </div>
            <a
              href={`mailto:${PROFILE_DATA.email}`}
              className="mt-3 inline-flex min-h-[44px] max-w-full items-center gap-2 break-all text-sm text-[#B8C2D6] transition-colors duration-200 hover:text-[#38BDF8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8] rounded"
            >
              <Mail className="h-4 w-4 shrink-0 text-[#7C83FF]" aria-hidden="true" />
              <span>{PROFILE_DATA.email}</span>
            </a>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 flex flex-col gap-2 border-t border-white/[0.08] pt-6 text-xs text-[#8491A8] sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {currentYear} {PROFILE_DATA.name}. All rights reserved.
          </p>
          <p className="text-[#8491A8]">
            {PROFILE_DATA.title} Portfolio
          </p>
        </div>
      </Container>
    </footer>
  );
}
