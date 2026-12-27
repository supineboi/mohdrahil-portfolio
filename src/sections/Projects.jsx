import { FiArrowUpRight, FiCheckCircle, FiExternalLink } from 'react-icons/fi';
import Reveal from '../components/ui/Reveal';
import SectionHeading from '../components/ui/SectionHeading';
import TechnologyBadge from '../components/ui/TechnologyBadge';
import { projects } from '../data/resumeData';

function ProjectCard({ project }) {
  return (
    <Reveal className="project-card">
      <div className="project-topline">
        <span className="project-number">{project.number} / FEATURED WORK</span>
        <span className={`status-pill ${project.status === 'In progress' ? 'status-progress' : ''}`}>{project.status}</span>
      </div>
      <div className="project-content">
        <div className="project-title-row">
          <div>
            <p className="project-type">{project.type}</p>
            <h3>{project.name}</h3>
          </div>
          <span className="project-arrow"><FiArrowUpRight /></span>
        </div>
        <p className="project-description">{project.description}</p>
        <ul className="project-details">
          {project.details.map(detail => <li key={detail}><FiCheckCircle /> <span>{detail}</span></li>)}
        </ul>
        <div className="tag-list">{project.stack.map(tag => <TechnologyBadge key={tag} name={tag} />)}</div>
        {project.link && <a className="project-link" href={project.link} target="_blank" rel="noreferrer">{project.linkLabel} <FiExternalLink /></a>}
      </div>
    </Reveal>
  );
}

function Projects() {
  return (
    <section className="section-wrap section-block projects-section" id="projects">
      <SectionHeading
        number="02"
        eyebrow="Selected work"
        title={<>A few things I’ve<br /><span>helped bring to life.</span></>}
        description="A mix of independent work and product engineering. Each project reflects a different part of the problems I enjoy solving."
      />
      <div className="projects-grid">{projects.map(project => <ProjectCard key={project.number} project={project} />)}</div>
    </section>
  );
}

export default Projects;
