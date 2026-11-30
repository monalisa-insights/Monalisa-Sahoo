import { TechIcon } from '@/components/common/TechIcon';
import { Container } from '@/components/ui/Container';
import { GlassCard } from '@/components/ui/GlassCard';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ANALYTICAL_CAPABILITIES, TECHNICAL_SKILL_CATEGORIES } from '@/data/skills';

export function Skills() {
  return (
    <section id="skills" className="section-spacing">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Technical Skills"
            title="Analytics Stack &"
            highlight="Capabilities"
            subtitle="Core programming languages, query tools, BI platforms, databases, and analytical methods from my resume."
          />
        </Reveal>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-6">
          {TECHNICAL_SKILL_CATEGORIES.map((category, categoryIndex) => {
            const isBottomRow = categoryIndex >= 3;
            const isLastTabletSpan = categoryIndex === 4;

            return (
              <Reveal
                key={category.id}
                delay={categoryIndex * 0.05}
                className={
                  isLastTabletSpan
                    ? 'md:col-span-2 lg:col-span-3'
                    : isBottomRow
                      ? 'lg:col-span-3'
                      : 'lg:col-span-2'
                }
              >
                <GlassCard padding="md" className="flex h-full flex-col">
                  <h3 className="text-base font-semibold tracking-tight text-[#F8FAFC] sm:text-lg">
                    {category.title}
                  </h3>

                  <ul
                    className={
                      isLastTabletSpan
                        ? 'mt-4 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-1'
                        : 'mt-4 flex flex-col gap-3'
                    }
                  >
                    {category.skills.map((skill) => (
                      <li
                        key={skill.name}
                        className="group flex items-start gap-3.5 rounded-xl border border-white/[0.08] bg-white/[0.03] px-3.5 py-3 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#7C83FF]/35 hover:bg-white/[0.06] motion-reduce:hover:translate-y-0"
                      >
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/[0.1] bg-[#080B16]/70">
                          <TechIcon iconKey={skill.iconKey} className="h-5 w-5" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-[#F8FAFC] sm:text-[15px]">
                            {skill.name}
                          </p>
                          {skill.subLabel ? (
                            <p className="mt-0.5 text-xs leading-relaxed text-[#8491A8]">
                              {skill.subLabel}
                            </p>
                          ) : null}
                        </div>
                      </li>
                    ))}
                  </ul>
                </GlassCard>
              </Reveal>
            );
          })}
        </div>

        {/* Text-based Analytical Capabilities */}
        <Reveal delay={0.2}>
          <GlassCard padding="md" className="mt-6">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div className="min-w-0">
                <h3 className="text-base font-semibold text-[#F8FAFC] sm:text-lg">
                  Data Analysis &amp; Reporting Capabilities
                </h3>
                <p className="mt-1 text-xs text-[#8491A8] sm:text-sm">
                  Core analytical methodologies applied across projects and internship workflows.
                </p>
              </div>
            </div>

            <ul className="mt-4 flex flex-wrap gap-2.5">
              {ANALYTICAL_CAPABILITIES.map((capability) => (
                <li
                  key={capability}
                  className="rounded-xl border border-white/[0.1] bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-[#B8C2D6] transition-colors duration-200 hover:border-[#38BDF8]/40 hover:bg-white/[0.08] hover:text-[#F8FAFC] sm:text-sm"
                >
                  {capability}
                </li>
              ))}
            </ul>
          </GlassCard>
        </Reveal>
      </Container>
    </section>
  );
}
