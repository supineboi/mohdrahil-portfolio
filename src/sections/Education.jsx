import Reveal from '../components/ui/Reveal';
import SectionHeading from '../components/ui/SectionHeading';
import { education } from '../data/resumeData';

function Education() {
  return (
    <section className="section-wrap section-block education-section" id="education">
      <SectionHeading
        number="05"
        eyebrow="Education"
        title={<>Education &<br /><span>academic foundations.</span></>}
        description="Academic background from university through secondary school."
      />
      <div className="education-list">
        {education.map((entry, index) => (
          <Reveal className="education-entry" key={entry.degree} delay={index * 0.06}>
            <div className="education-meta">
              <span className="education-index">0{index + 1}</span>
              <span>{entry.period}</span>
            </div>
            <div className="education-entry-copy">
              <h3>{entry.degree}</h3>
              <p>{entry.institution}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export default Education;
