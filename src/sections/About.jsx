import { FiArrowUpRight } from 'react-icons/fi';
import Reveal from '../components/ui/Reveal';
import SectionHeading from '../components/ui/SectionHeading';
import { highlights, personalInfo, summary } from '../data/resumeData';

function About() {
  return (
    <section className="section-wrap section-block" id="about">
      <SectionHeading
        number="01"
        eyebrow="A little about me"
        title={<>Engineer by craft.<br /><span>Curious by default.</span></>}
        description="I like working where product thinking meets engineering depth — solving real problems without making the system harder to maintain."
      />
      <div className="about-layout">
        <Reveal className="about-copy">
          <p className="large-copy">{summary}</p>
          <p className="body-copy">My experience spans product engineering, third-party platform integrations, distributed processing, data architecture, and AI-assisted workflows. I care about clear boundaries, secure execution, useful abstractions, and the details that make software dependable.</p>
          <a className="text-link" href={`mailto:${personalInfo.email}`}>Have a project in mind? Let’s talk <FiArrowUpRight /></a>
        </Reveal>
        <Reveal className="stat-grid" delay={0.12}>
          {highlights.map((item, index) => (
            <div className="stat-card" key={item.label}>
              <span className="stat-number">{item.value}</span>
              <span className="stat-label">{item.label}</span>
              <span className="stat-index">0{index + 1}</span>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

export default About;
