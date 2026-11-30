import { BarChart3, Briefcase, FolderKanban, GraduationCap } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { GlassCard } from '@/components/ui/GlassCard';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ABOUT_HIGHLIGHTS, PROFILE_DATA } from '@/data/profile';

const HIGHLIGHT_ICONS = {
  education: GraduationCap,
  internship: Briefcase,
  projects: FolderKanban,
  tools: BarChart3,
} as const;

const FOCUS_AREAS = [
  'Python-based data analysis',
  'SQL querying & aggregations',
  'Excel-based analysis',
  'Business intelligence dashboards',
  'Exploratory data analysis',
  'Data cleaning & validation',
];

export function About() {
  return (
    <section id="about" className="section-spacing">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="About Me"
            title="Transforming Raw Data Into"
            highlight="Actionable Insights"
            subtitle="Analytical mindset backed by practical experience across Python, SQL, Excel, and BI visualization workflows."
          />
        </Reveal>

        <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Left Column: Professional Introduction */}
          <Reveal className="lg:col-span-7" delay={0.05}>
            <GlassCard padding="lg" className="h-full">
              <h3 className="text-card-title font-semibold text-[#F8FAFC]">
                Professional Background &amp; Analytical Approach
              </h3>

              <p className="mt-4 text-sm leading-relaxed text-[#B8C2D6] sm:text-base">
                {PROFILE_DATA.objective}
              </p>

              <p className="mt-4 text-sm leading-relaxed text-[#B8C2D6] sm:text-base">
                Through hands-on internship work and four end-to-end analytics projects, I bring
                strong analytical thinking, structured problem solving, and adaptability to clean
                messy datasets, uncover meaningful trends, and communicate insights clearly to
                stakeholders.
              </p>

              <div className="mt-6 border-t border-white/[0.08] pt-5">
                <p className="font-mono text-xs font-medium tracking-wider text-[#38BDF8] uppercase">
                  Core Practical Experience
                </p>
                <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {FOCUS_AREAS.map((area) => (
                    <li
                      key={area}
                      className="flex items-center gap-2.5 text-sm text-[#F8FAFC]/90"
                    >
                      <span
                        className="h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-[#7C83FF] to-[#38BDF8]"
                        aria-hidden="true"
                      />
                      <span>{area}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </GlassCard>
          </Reveal>

          {/* Right Column: Key Professional Highlights */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            {ABOUT_HIGHLIGHTS.map((item, index) => {
              const Icon =
                HIGHLIGHT_ICONS[item.id as keyof typeof HIGHLIGHT_ICONS] ?? BarChart3;

              return (
                <Reveal key={item.id} delay={0.08 + index * 0.05}>
                  <GlassCard hoverable padding="md" className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#7C83FF]/30 bg-gradient-to-br from-[#7C83FF]/20 to-[#38BDF8]/15 text-[#38BDF8]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-base font-semibold text-[#F8FAFC]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-[#B8C2D6]">
                        {item.subtitle}
                      </p>
                    </div>
                  </GlassCard>
                </Reveal>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
