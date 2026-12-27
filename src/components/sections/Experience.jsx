import { FiBriefcase, FiCalendar } from 'react-icons/fi';
import Reveal from '../ui/Reveal';
import SectionHeading from '../ui/SectionHeading';
import { experience } from '../../data/resumeData';

function Experience() {
  return (
    <section className="section-wrap section-block" id="experience">
      <SectionHeading
        number="03"
        eyebrow="The journey"
        title={<>Experience that<br /><span>shapes the work.</span></>}
        description="Roles, responsibilities, and the engineering problems I’ve worked on along the way."
      />
      <div className="experience-list">
        {experience.map((job, index) => (
          <Reveal className="experience-card" key={job.company} delay={index * 0.06}>
            <div className="experience-card-head">
              <div className="experience-card-title">
                <span className="experience-index">{String(index + 1).padStart(2, '0')}</span>
                <div>
                  <p className="experience-company"><FiBriefcase aria-hidden="true" /> {job.company}</p>
                  <h3>{job.role}</h3>
                </div>
              </div>
              <div className="experience-meta">
                <span className="experience-period"><FiCalendar aria-hidden="true" /> {job.period}</span>
                <span className="experience-kind">{job.kind}</span>
              </div>
            </div>
            <ul className="experience-points">
              {job.points.map(point => <li key={point}>{point}</li>)}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export default Experience;
