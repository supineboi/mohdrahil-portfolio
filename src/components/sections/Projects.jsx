import { lazy, Suspense } from 'react';
import SectionHeading from '../ui/SectionHeading';
import ProjectCard from './ProjectCard';
import { projects } from '../../data/resumeData';

const ProjectCarousel = lazy(() => import('./ProjectCarousel'));

function Projects() {
  return (
    <section className="section-wrap section-block projects-section" id="projects">
      <SectionHeading
        number="02"
        eyebrow="Selected work"
        title={<>A few things I’ve<br /><span>helped bring to life.</span></>}
        description="A mix of independent work and product engineering. Each project reflects a different part of the problems I enjoy solving."
      />
      <Suspense fallback={<div className="projects-grid">{projects.map(project => <ProjectCard key={project.number} project={project} />)}</div>}>
        <ProjectCarousel projects={projects} />
      </Suspense>
    </section>
  );
}

export default Projects;
