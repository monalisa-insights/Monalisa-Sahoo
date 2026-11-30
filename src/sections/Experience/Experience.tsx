import { Briefcase, Calendar, CheckCircle2, Globe } from 'lucide-react';
import { AnimatedCounter } from '@/components/ui/AnimatedCounter';
import { Container } from '@/components/ui/Container';
import { GlassCard } from '@/components/ui/GlassCard';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { EXPERIENCE_DATA } from '@/data/experience';

export function Experience() {
  return (
    <section id="experience" className="section-spacing">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Work Experience"
            title="Internship &"
            highlight="Measurable Impact"
            subtitle="Hands-on experience cleaning datasets, automating analytical workflows, and building stakeholder reports."
          />
        </Reveal>

        <div className="relative pl-5 sm:pl-9">
          {/* Vertical Timeline Line */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-[7px] w-px bg-gradient-to-b from-[#7C83FF] via-[#38BDF8]/60 to-transparent sm:left-[11px]"
          />

          {EXPERIENCE_DATA.map((item) => (
            <div key={item.id} className="relative space-y-6">
              {/* Timeline Node */}
              <div
                aria-hidden="true"
                className="absolute top-6 -left-[20px] flex h-4 w-4 items-center justify-center rounded-full border border-[#38BDF8]/60 bg-[#080B16] shadow-[0_0_16px_rgba(56,189,248,0.45)] sm:-left-[34px] sm:h-5 sm:w-5"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-[#7C83FF] to-[#38BDF8] sm:h-2 sm:w-2" />
              </div>

              <Reveal>
                <GlassCard padding="lg">
                  <div className="flex flex-col justify-between gap-4 border-b border-white/[0.08] pb-5 md:flex-row md:items-center">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2.5 text-[#38BDF8]">
                        <Briefcase className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span className="font-mono text-xs font-semibold tracking-wider uppercase">
                          Internship Experience
                        </span>
                      </div>
                      <h3 className="text-card-title mt-2 font-bold text-[#F8FAFC]">
                        {item.role}
                      </h3>
                      <p className="mt-1 text-base font-medium text-[#B8C2D6]">
                        {item.company}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2.5">
                      <span className="inline-flex items-center gap-1.5 rounded-xl border border-white/[0.1] bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-[#B8C2D6] sm:text-sm">
                        <Globe className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
                        {item.workMode}
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-xl border border-[#7C83FF]/30 bg-[#7C83FF]/10 px-3 py-1.5 font-mono text-xs font-medium text-[#F8FAFC] sm:text-sm">
                        <Calendar className="h-3.5 w-3.5 text-[#7C83FF]" aria-hidden="true" />
                        {item.duration}
                      </span>
                    </div>
                  </div>

                  {/* Responsibilities */}
                  <div className="mt-5">
                    <h4 className="font-mono text-xs font-semibold tracking-wider text-[#8491A8] uppercase">
                      Responsibilities &amp; Contributions
                    </h4>
                    <ul className="mt-3 space-y-3">
                      {item.responsibilities.map((responsibility) => (
                        <li
                          key={responsibility}
                          className="flex items-start gap-3 text-sm leading-relaxed text-[#B8C2D6] sm:text-base"
                        >
                          <CheckCircle2
                            className="mt-1 h-4 w-4 shrink-0 text-[#38BDF8]"
                            aria-hidden="true"
                          />
                          <span>{responsibility}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Three Numerical Achievement Highlights */}
                  <div className="mt-7 border-t border-white/[0.08] pt-6">
                    <h4 className="font-mono text-xs font-semibold tracking-wider text-[#38BDF8] uppercase">
                      Key Contribution Highlights
                    </h4>

                    <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
                      {item.achievements.map((metric) => (
                        <div
                          key={metric.id}
                          className="rounded-xl border border-white/[0.1] bg-[#080B16]/65 p-4 transition-colors duration-200 hover:border-[#38BDF8]/40"
                        >
                          <p className="text-3xl font-bold tracking-tight sm:text-4xl">
                            <AnimatedCounter
                              value={metric.value}
                              suffix={metric.suffix}
                              className="gradient-text-primary"
                            />
                          </p>
                          <p className="mt-2 text-xs leading-relaxed text-[#B8C2D6] sm:text-sm">
                            {metric.description}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </GlassCard>
              </Reveal>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
