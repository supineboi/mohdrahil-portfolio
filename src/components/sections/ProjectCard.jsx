import { FiArrowUpRight, FiCheckCircle, FiExternalLink } from 'react-icons/fi';
import Reveal from '../ui/Reveal';
import TechnologyBadge from '../ui/TechnologyBadge';

function ProjectCard({ project }) {
  return (
    <Reveal className="project-card">
      <div className="project-topline">
        <span className="project-number">{project.number} / FEATURED WORK</span>
        <span className={`status-pill ${project.status === 'In progress' ? 'status-progress' : ''}`}>
          {project.status}
        </span>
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
          {project.details.map(detail => (
            <li key={detail}><FiCheckCircle /> <span>{detail}</span></li>
          ))}
        </ul>
        <div className="tag-list">
          {project.stack.map(tag => <TechnologyBadge key={tag} name={tag} />)}
        </div>
        {project.link && (
          <a className="project-link" href={project.link} target="_blank" rel="noreferrer">
            {project.linkLabel} <FiExternalLink />
          </a>
        )}
      </div>
    </Reveal>
  );
}

export default ProjectCard;
