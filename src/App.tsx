import { MainLayout } from '@/components/layout/MainLayout';
import { About } from '@/sections/About/About';
import { Contact } from '@/sections/Contact/Contact';
import { Education } from '@/sections/Education/Education';
import { Experience } from '@/sections/Experience/Experience';
import { Hero } from '@/sections/Hero/Hero';
import { Projects } from '@/sections/Projects/Projects';
import { Skills } from '@/sections/Skills/Skills';
import { SoftSkills } from '@/sections/SoftSkills/SoftSkills';

export default function App() {
  return (
    <MainLayout>
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Education />
      <SoftSkills />
      <Contact />
    </MainLayout>
  );
}
