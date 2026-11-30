import { Award, Calendar, GraduationCap, MapPin } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { GlassCard } from '@/components/ui/GlassCard';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { EDUCATION_DATA } from '@/data/experience';

export function Education() {
  return (
    <section id="education" className="section-spacing">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Academic Background"
            title="Education &"
            highlight="Qualifications"
            subtitle="Undergraduate foundation supporting quantitative reasoning and structured problem solving."
          />
        </Reveal>

        <div className="grid gap-6">
          {EDUCATION_DATA.map((edu, index) => (
            <Reveal key={edu.id} delay={index * 0.06}>
              <GlassCard hoverable padding="lg">
                <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center md:gap-6">
                  <div className="flex items-start gap-3.5 sm:gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#7C83FF]/35 bg-gradient-to-br from-[#7C83FF]/20 to-[#38BDF8]/15 text-[#38BDF8] sm:h-12 sm:w-12 sm:rounded-2xl">
                      <GraduationCap className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
                    </div>

                    <div className="min-w-0">
                      <h3 className="text-card-title font-bold text-[#F8FAFC]">
                        {edu.degree}
                      </h3>
                      <p className="mt-1 text-base font-medium text-[#B8C2D6]">
                        {edu.institution}
                      </p>

                      <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#8491A8] sm:text-sm">
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="h-4 w-4 text-[#7C83FF]" aria-hidden="true" />
                          {edu.location}
                        </span>
                        <span className="inline-flex items-center gap-1.5 font-mono">
                          <Calendar className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />
                          {edu.duration}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 self-start rounded-2xl border border-white/[0.12] bg-[#080B16]/70 px-5 py-3.5 md:self-center">
                    <Award className="h-5 w-5 shrink-0 text-[#38BDF8]" aria-hidden="true" />
                    <div>
                      <p className="font-mono text-[11px] tracking-wider text-[#8491A8] uppercase">
                        {edu.scoreLabel}
                      </p>
                      <p className="text-xl font-bold text-[#F8FAFC]">
                        <span className="gradient-text-primary">{edu.scoreValue}</span>
                      </p>
                    </div>
                  </div>
                </div>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
