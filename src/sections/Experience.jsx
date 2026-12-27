import Reveal from '../components/ui/Reveal';
import SectionHeading from '../components/ui/SectionHeading';
import { experience } from '../data/resumeData';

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
          <Reveal className="experience-item" key={job.company} delay={index * 0.06}>
            <div className="experience-meta">
              <span className="experience-index">0{index + 1}</span>
              <span>{job.period}</span>
            </div>
            <div className="experience-main">
              <div className="experience-heading">
                <div><h3>{job.role}</h3><p>{job.company}</p></div>
                <span className="experience-kind">{job.kind}</span>
              </div>
              <ul>{job.points.map(point => <li key={point}>{point}</li>)}</ul>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export default Experience;
