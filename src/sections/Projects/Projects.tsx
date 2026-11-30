import { useRef, useState } from 'react';
import { Container } from '@/components/ui/Container';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { PROJECTS_DATA } from '@/data/projects';
import { ProjectCard } from '@/sections/Projects/ProjectCard';
import { ProjectModal } from '@/sections/Projects/ProjectModal';
import type { ProjectItem } from '@/types/portfolio';

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);

  const handleOpenProject = (project: ProjectItem) => {
    lastFocusedRef.current = document.activeElement as HTMLElement | null;
    setSelectedProject(project);
  };

  const handleCloseProject = () => {
    setSelectedProject(null);
    requestAnimationFrame(() => {
      lastFocusedRef.current?.focus();
    });
  };

  return (
    <section id="projects" className="section-spacing">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Featured Work"
            title="Projects &"
            highlight="Case Studies"
            subtitle="Four practical data analytics and business intelligence projects built with Python, SQL, Excel, and Power BI."
          />
        </Reveal>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {PROJECTS_DATA.map((project, index) => (
            <Reveal key={project.id} delay={index * 0.06}>
              <ProjectCard project={project} onSelect={handleOpenProject} />
            </Reveal>
          ))}
        </div>
      </Container>

      <ProjectModal project={selectedProject} onClose={handleCloseProject} />
    </section>
  );
}
