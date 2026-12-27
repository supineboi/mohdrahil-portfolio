import {
  FiCode, FiCpu, FiDatabase, FiGlobe, FiLayers,
} from 'react-icons/fi';
import Reveal from '../components/ui/Reveal';
import SectionHeading from '../components/ui/SectionHeading';
import TechnologyBadge from '../components/ui/TechnologyBadge';
import { skills } from '../data/resumeData';

function Skills() {
  const icons = [FiCode, FiLayers, FiCpu, FiDatabase, FiGlobe];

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
          const Icon = icons[index] || FiCode;
          return (
            <Reveal className="skill-group" key={group.category} delay={index * 0.04}>
              <div className="skill-group-heading"><Icon /><h3>{group.category}</h3><span>0{index + 1}</span></div>
              <div className="skill-tags">{group.items.map(item => <TechnologyBadge key={item} name={item} />)}</div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

export default Skills;
