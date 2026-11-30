import {
  BrainCircuit,
  Lightbulb,
  MessageSquareText,
  RefreshCw,
  Users,
} from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { GlassCard } from '@/components/ui/GlassCard';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { SOFT_SKILLS } from '@/data/skills';

const SOFT_SKILL_ICONS = {
  'problem-solving': Lightbulb,
  'team-collaboration': Users,
  'analytical-thinking': BrainCircuit,
  communication: MessageSquareText,
  adaptability: RefreshCw,
} as const;

export function SoftSkills() {
  return (
    <section id="soft-skills" className="section-spacing">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Professional Strengths"
            title="Core"
            highlight="Soft Skills"
            subtitle="Interpersonal and analytical strengths supporting effective team collaboration and stakeholder communication."
          />
        </Reveal>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6 xl:grid-cols-5">
          {SOFT_SKILLS.map((skill, index) => {
            const Icon =
              SOFT_SKILL_ICONS[skill.id as keyof typeof SOFT_SKILL_ICONS] ?? Lightbulb;

            const spanClass =
              index === 4
                ? 'sm:col-span-2 lg:col-span-3 xl:col-span-1'
                : index === 3
                  ? 'lg:col-span-3 xl:col-span-1'
                  : 'lg:col-span-2 xl:col-span-1';

            return (
              <Reveal key={skill.id} delay={index * 0.05} className={spanClass}>
                <GlassCard hoverable padding="md" className="flex h-full flex-col">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#7C83FF]/30 bg-gradient-to-br from-[#7C83FF]/20 to-[#38BDF8]/15 text-[#38BDF8]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-[#F8FAFC]">
                    {skill.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#B8C2D6] sm:text-sm">
                    {skill.description}
                  </p>
                </GlassCard>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
