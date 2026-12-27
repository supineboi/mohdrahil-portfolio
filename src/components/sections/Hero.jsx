import { motion } from 'framer-motion';
import {
  FiArrowDownRight, FiArrowUpRight, FiCode, FiCpu, FiDownload, FiGithub, FiLinkedin, FiMail,
} from 'react-icons/fi';
import { personalInfo } from '../../data/resumeData';

function Hero() {
  return (
    <section className="hero section-wrap" id="home">
      <div className="hero-grid">
        <div className="hero-copy">
          <motion.p className="eyebrow hero-eyebrow" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
            <span className="availability-dot" /> FULL STACK ENGINEER <span className="eyebrow-divider">·</span>
          </motion.p>
          <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08, duration: 0.65 }}>
            Building software<br />that <span>moves work</span><br />forward<span className="hero-period">.</span>
          </motion.h1>
          <motion.p className="hero-summary" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            I’m {personalInfo.name}. I build scalable SaaS products, dependable backend systems, and practical AI-powered experiences.
          </motion.p>
          <motion.div className="hero-actions" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.32 }}>
            <a className="button button-primary" href="#projects">Explore my work <FiArrowUpRight /></a>
            <a className="button button-quiet" href={personalInfo.resume} target="_blank" rel="noreferrer"><FiDownload /> Download resume</a>
          </motion.div>
          <motion.div className="hero-socials" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.48 }}>
            <a href={personalInfo.social.github} target="_blank" rel="noreferrer"><FiGithub /> GitHub</a>
            <a href={personalInfo.social.linkedin} target="_blank" rel="noreferrer"><FiLinkedin /> LinkedIn</a>
            <a href={`mailto:${personalInfo.email}`}><FiMail /> Email</a>
          </motion.div>
        </div>
        <motion.div className="hero-visual" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.15 }}>
          <div className="visual-orbit orbit-one" />
          <div className="visual-orbit orbit-two" />
          <div className="visual-card">
            <img src={personalInfo.profileImage} alt={`${personalInfo.name} working at a desk`} />
            <div className="visual-card-caption"><span>Currently building</span><strong>Thoughtful digital products.</strong></div>
          </div>
          <div className="floating-tag tag-top"><FiCode /> Full-stack development</div>
          <div className="floating-tag tag-bottom"><FiCpu /> AI & automation</div>
          <span className="visual-index">01 — 05</span>
        </motion.div>
      </div>
      <div className="hero-bottomline">
        <span>PRODUCT ENGINEERING / SYSTEMS / AI</span>
        <a href="#about">Scroll to explore <FiArrowDownRight /></a>
      </div>
    </section>
  );
}

export default Hero;
