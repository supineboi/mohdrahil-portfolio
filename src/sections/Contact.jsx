import { FiArrowUpRight } from 'react-icons/fi';
import Reveal from '../components/ui/Reveal';
import { personalInfo } from '../data/resumeData';

function Contact() {
  return (
    <section className="contact-section" id="contact">
      <div className="section-wrap contact-inner">
        <Reveal>
          <p className="eyebrow"><span>06</span> / WHAT’S NEXT</p>
          <h2>Have a good problem?<br /><span>Let’s solve it.</span></h2>
          <p className="contact-copy">I’m open to conversations about engineering opportunities, interesting products, and thoughtful collaborations.</p>
          <a className="button button-primary contact-button" href={`mailto:${personalInfo.email}`}>Start a conversation <FiArrowUpRight /></a>
        </Reveal>
        <Reveal className="contact-aside" delay={0.12}>
          <div><span>EMAIL</span><a href={`mailto:${personalInfo.email}`}>{personalInfo.email} <FiArrowUpRight /></a></div>
          <div className="contact-socials">
            <a href={personalInfo.social.github} target="_blank" rel="noreferrer">GitHub <FiArrowUpRight /></a>
            <a href={personalInfo.social.linkedin} target="_blank" rel="noreferrer">LinkedIn <FiArrowUpRight /></a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default Contact;
