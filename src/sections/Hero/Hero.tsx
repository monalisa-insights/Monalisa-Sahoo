import { ArrowRight, ChevronDown, Download, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import resumePdf from '@/assets/resume/Monalisa_Sahoo_Resume.pdf';
import { SocialLinks } from '@/components/common/SocialLinks';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { GlassCard } from '@/components/ui/GlassCard';
import { PROFILE_DATA } from '@/data/profile';
import { useReducedMotion } from '@/hooks/useReducedMotion';

function AbstractAnalyticsVisual({ reducedMotion }: { reducedMotion: boolean }) {
  const barHeights = [42, 68, 54, 84, 62, 92, 76];

  return (
    <div aria-hidden="true" className="relative mx-auto w-full max-w-[480px]">
      {/* Subtle ambient glow behind glass frame */}
      <div
        className="pointer-events-none absolute -inset-4 rounded-3xl opacity-45 blur-2xl"
        style={{
          background:
            'radial-gradient(circle at 30% 25%, rgba(124, 131, 255, 0.35), transparent 60%), radial-gradient(circle at 75% 75%, rgba(56, 189, 248, 0.28), transparent 60%)',
        }}
      />

      <GlassCard padding="md" className="relative border-white/[0.14] bg-[#0D1324]/70 sm:p-7">
        {/* Top window bar */}
        <div className="flex items-center justify-between border-b border-white/[0.08] pb-3.5 sm:pb-4">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[#7C83FF]/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#38BDF8]/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#A78BFA]/70" />
          </div>
          <span className="font-mono text-[11px] tracking-wider text-[#8491A8] uppercase">
            Analytics Workspace
          </span>
        </div>

        {/* Abstract SVG trend line & nodes */}
        <div className="mt-4 rounded-xl border border-white/[0.08] bg-[#080B16]/70 p-3.5 sm:mt-5 sm:p-4">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-[11px] text-[#B8C2D6]">
              Exploratory Trend Signal
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#38BDF8]/10 px-2.5 py-0.5 font-mono text-[11px] text-[#38BDF8]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8]" />
              Python · SQL · BI
            </span>
          </div>

          <svg viewBox="0 0 360 120" className="h-28 w-full overflow-visible">
            <defs>
              <linearGradient id="hero-line-grad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#7C83FF" />
                <stop offset="100%" stopColor="#38BDF8" />
              </linearGradient>
              <linearGradient id="hero-area-grad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.28" />
                <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
              </linearGradient>
            </defs>

            {/* Horizontal reference lines */}
            <line x1="0" y1="25" x2="360" y2="25" stroke="rgba(255,255,255,0.06)" strokeDasharray="4 4" />
            <line x1="0" y1="60" x2="360" y2="60" stroke="rgba(255,255,255,0.06)" strokeDasharray="4 4" />
            <line x1="0" y1="95" x2="360" y2="95" stroke="rgba(255,255,255,0.06)" strokeDasharray="4 4" />

            {/* Area fill */}
            <path
              d="M 8 95 C 48 88, 62 56, 102 62 C 142 68, 162 34, 204 42 C 246 50, 266 20, 306 26 C 328 29, 342 18, 352 14 L 352 112 L 8 112 Z"
              fill="url(#hero-area-grad)"
            />

            {/* Trend curve */}
            <motion.path
              d="M 8 95 C 48 88, 62 56, 102 62 C 142 68, 162 34, 204 42 C 246 50, 266 20, 306 26 C 328 29, 342 18, 352 14"
              fill="none"
              stroke="url(#hero-line-grad)"
              strokeWidth="2.5"
              strokeLinecap="round"
              initial={reducedMotion ? false : { pathLength: 0, opacity: 0.4 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 1.2, ease: 'easeOut' }}
            />

            {/* Data points */}
            {[
              [8, 95],
              [102, 62],
              [204, 42],
              [306, 26],
              [352, 14],
            ].map(([cx, cy], index) => (
              <g key={index}>
                <circle cx={cx} cy={cy} r="6" fill="rgba(56, 189, 248, 0.18)" />
                <circle cx={cx} cy={cy} r="3" fill="#38BDF8" stroke="#080B16" strokeWidth="1.5" />
              </g>
            ))}
          </svg>
        </div>

        {/* Bottom bar distribution & tool focus pills */}
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-white/[0.08] bg-[#080B16]/60 p-3.5">
            <p className="font-mono text-[11px] text-[#8491A8]">Distribution Matrix</p>
            <div className="mt-3 flex h-16 items-end gap-2">
              {barHeights.map((height, idx) => (
                <div
                  key={idx}
                  className="flex-1 rounded-t-md bg-gradient-to-t from-[#7C83FF]/50 to-[#38BDF8]/90"
                  style={{ height: `${height}%` }}
                />
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-white/[0.08] bg-[#080B16]/60 p-3.5">
            <p className="font-mono text-[11px] text-[#8491A8]">Core Workflow</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {['Data Cleaning', 'EDA', 'SQL Queries', 'Dashboards'].map((tag) => (
                <span
                  key={tag}
                  className="rounded-lg border border-white/[0.08] bg-white/[0.04] px-2 py-1 text-[11px] font-medium text-[#B8C2D6]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </GlassCard>
    </div>
  );
}

export function Hero() {
  const prefersReducedMotion = useReducedMotion();

  const itemMotion = (delay: number) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100dvh-72px)] items-center py-10 sm:py-16 lg:py-20"
    >
      <Container>
        <div className="grid items-center gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-10 xl:gap-12">
          {/* Left Column: Identity & CTAs */}
          <div className="min-w-0 lg:col-span-7">
            <motion.div {...itemMotion(0)}>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#7C83FF]/30 bg-[#7C83FF]/10 px-3.5 py-1.5 font-mono text-xs font-semibold tracking-widest text-[#38BDF8] uppercase">
                <Sparkles className="h-3.5 w-3.5 text-[#7C83FF]" aria-hidden="true" />
                {PROFILE_DATA.heroLabel}
              </span>
            </motion.div>

            <motion.h1
              {...itemMotion(0.08)}
              className="text-hero-title mt-5 font-bold tracking-tight text-[#F8FAFC]"
            >
              <span className="gradient-text-primary">{PROFILE_DATA.name}</span>
            </motion.h1>

            <motion.p
              {...itemMotion(0.16)}
              className="mt-3 font-mono text-base font-medium tracking-wide text-[#A78BFA] sm:text-lg"
            >
              {PROFILE_DATA.title}
            </motion.p>

            <motion.p
              {...itemMotion(0.24)}
              className="mt-5 max-w-2xl text-lg leading-relaxed font-medium text-[#F8FAFC]/95 sm:text-xl"
            >
              &ldquo;{PROFILE_DATA.heroTagline}&rdquo;
            </motion.p>

            <motion.p
              {...itemMotion(0.32)}
              className="mt-4 max-w-2xl text-sm leading-relaxed text-[#B8C2D6] sm:text-base"
            >
              Focused on data cleaning, exploratory data analysis, dashboard development, and
              analytical problem-solving to support data-driven business decisions.
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              {...itemMotion(0.4)}
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center"
            >
              <Button
                href="#projects"
                variant="primary"
                size="lg"
                rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
                className="w-full sm:w-auto"
              >
                Explore My Projects
              </Button>

              <Button
                href={resumePdf}
                download={PROFILE_DATA.resumeFileName}
                variant="secondary"
                size="lg"
                leftIcon={<Download className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />}
                className="w-full sm:w-auto"
              >
                Download Resume
              </Button>

              <Button href="#contact" variant="ghost" size="lg" className="w-full sm:w-auto">
                Let&apos;s Connect
              </Button>
            </motion.div>

            {/* Verified Social Profiles */}
            <motion.div
              {...itemMotion(0.48)}
              className="mt-7 flex flex-wrap items-center gap-3 sm:mt-8 sm:gap-4"
            >
              <span className="font-mono text-xs tracking-wider text-[#8491A8] uppercase">
                Profiles
              </span>
              <span className="h-px w-8 bg-white/[0.14]" aria-hidden="true" />
              <SocialLinks size="sm" />
            </motion.div>
          </div>

          {/* Right Column: Abstract Data Visualization Composition */}
          <motion.div {...itemMotion(0.22)} className="min-w-0 lg:col-span-5">
            <AbstractAnalyticsVisual reducedMotion={prefersReducedMotion} />
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <div className="mt-10 hidden justify-center lg:flex">
          <a
            href="#about"
            aria-label="Scroll to About section"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] px-4 py-2 font-mono text-xs text-[#8491A8] transition-colors duration-200 hover:border-[#38BDF8]/40 hover:text-[#F8FAFC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8]"
          >
            <span>Scroll to explore</span>
            <ChevronDown
              className={
                prefersReducedMotion
                  ? 'h-4 w-4 text-[#38BDF8]'
                  : 'h-4 w-4 animate-bounce text-[#38BDF8]'
              }
              aria-hidden="true"
            />
          </a>
        </div>
      </Container>
    </section>
  );
}
