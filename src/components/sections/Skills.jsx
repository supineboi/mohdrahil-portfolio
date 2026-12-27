import {
  FiCloud, FiCode, FiCreditCard, FiCpu, FiDatabase, FiGlobe, FiLayers, FiLink, FiServer, FiTool,
} from 'react-icons/fi';
import Reveal from '../ui/Reveal';
import SectionHeading from '../ui/SectionHeading';
import TechnologyBadge from '../ui/TechnologyBadge';
import { skills } from '../../data/resumeData';

function Skills() {
  const categoryIcons = {
    Programming: FiCode,
    Frontend: FiLayers,
    Backend: FiServer,
    'AI & Agentic Systems': FiCpu,
    Databases: FiDatabase,
    'Cloud & APIs': FiCloud,
    'Third-Party Integrations': FiLink,
    'Payments & Billing': FiCreditCard,
    'Tools & Platforms': FiTool,
  };

  return (
    <section className="section-wrap section-block skills-section" id="skills">
      <SectionHeading
        number="04"
        eyebrow="Tools of the trade"
        title={<>A broad toolkit.<br /><span>Depth where it counts.</span></>}
        description="Technologies I’ve used to build products, integrate platforms, and operate backend systems."
      />
      <div className="skills-grid">
        {skills.map((group, index) => {
          const Icon = categoryIcons[group.category] || FiGlobe;
          return (
            <Reveal className="skill-group" key={group.category} delay={index * 0.04}>
              <div className="skill-group-heading">
                <Icon aria-hidden="true" />
                <h3>{group.category}</h3>
                <span>{String(index + 1).padStart(2, '0')}</span>
              </div>
              <div className="skill-tags">{group.items.map(item => <TechnologyBadge key={item} name={item} />)}</div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

export default Skills;
