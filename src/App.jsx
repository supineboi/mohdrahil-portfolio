import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  FiArrowDownRight, FiArrowUpRight, FiBriefcase, FiCode, FiDownload,
  FiGithub, FiLinkedin, FiMail, FiMenu, FiX, FiLayers,
  FiCpu, FiDatabase, FiExternalLink, FiCheckCircle,
  FiGlobe, FiKey, FiServer, FiBox, FiTool,
} from 'react-icons/fi';
import * as Si from 'react-icons/si';
import {
  personalInfo, summary, highlights, skills, projects, experience, education,
} from './data/resumeData';

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } },
};

function Reveal({ children, className = '', delay = 0 }) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.12 }}
      transition={{ delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

const technologyIcons = {
  'JavaScript (ES6+)': Si.SiJavascript,
  'Python': Si.SiPython,
  'PHP': Si.SiPhp,
  'C++': Si.SiCplusplus,
  'React.js': Si.SiReact,
  'Next.js': Si.SiNextdotjs,
  'TypeScript': Si.SiTypescript,
  'Redux Toolkit': Si.SiRedux,
  'Three.js': Si.SiThreedotjs,
  'React Three Fiber': Si.SiThreedotjs,
  'GSAP': Si.SiGreensock,
  'jQuery': Si.SiJquery,
  'Tailwind CSS': Si.SiTailwindcss,
  'Node.js': Si.SiNodedotjs,
  'Express.js': Si.SiExpress,
  'Pug': Si.SiPug,
  'EJS': Si.SiEjs,
  'Django': Si.SiDjango,
  'FastAPI': Si.SiFastapi,
  'Drupal': Si.SiDrupal,
  'MongoDB': Si.SiMongodb,
  'PostgreSQL': Si.SiPostgresql,
  'MySQL': Si.SiMysql,
  'DynamoDB': Si.SiAmazondynamodb,
  'Redis': Si.SiRedis,
  'Docker': Si.SiDocker,
  'Git': Si.SiGit,
  'GitHub': Si.SiGithub,
  'Postman': Si.SiPostman,
  'Jupyter Notebook': Si.SiJupyter,
  'Meta Ads': Si.SiMeta,
  'Google Ads': Si.SiGoogleads,
  'LinkedIn Ads': Si.SiLinkedin,
  'HubSpot': Si.SiHubspot,
  'Mailchimp': Si.SiMailchimp,
  'Webflow': Si.SiWebflow,
  'Stripe': Si.SiStripe,
  'Stripe Checkout': Si.SiStripe,
  'Razorpay': Si.SiRazorpay,
  'Razorpay Subscriptions': Si.SiRazorpay,
  'PhonePe': Si.SiPhonepe,
  'PhonePe Payments': Si.SiPhonepe,
  'AWS EC2': Si.SiAmazonec2,
  'AWS ECS': Si.SiAmazonecs,
  'AWS S3': Si.SiAmazons3,
  'AWS Lambda': Si.SiAwslambda,
  'AWS SNS': Si.SiAmazonsimpleemailservice,
  'AWS CloudWatch': Si.SiAmazoncloudwatch,
  'Klaviyo': FiMail,
  'MS SQL': FiDatabase,
  'BullMQ': FiLayers,
  'REST APIs': FiServer,
  'OAuth 2.0': FiKey,
  'Agentic RAG': FiCpu,
  'LLM Tool Calling': FiCpu,
  'Multi-Agent Systems': FiCpu,
  'Agentic AI': FiCpu,
  'MCP': FiCpu,
  'Tool calling': FiTool,
  'Gemini API': FiCpu,
  'Sequelize': FiDatabase,
};

function TechnologyBadge({ name }) {
  const Icon = technologyIcons[name] || FiBox;
  return (
    <span className="technology-badge">
      <Icon aria-hidden="true" />
      {name}
    </span>
  );
}

const navItems = [
  ['About', '#about'], ['Projects', '#projects'], ['Experience', '#experience'],
  ['Skills', '#skills'], ['Contact', '#contact'],
];

function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <nav className="nav-shell" aria-label="Main navigation">
        <a href="#home" className="wordmark" onClick={() => setOpen(false)}>
          MRK<span className="wordmark-dot">.</span>
        </a>
        <div className={`nav-links ${open ? 'nav-links-open' : ''}`}>
          {navItems.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>
          ))}
          <a className="nav-resume" href={personalInfo.resume} target="_blank" rel="noreferrer">
            Resume <FiArrowUpRight />
          </a>
        </div>
        <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label={open ? 'Close menu' : 'Open menu'}>
          {open ? <FiX /> : <FiMenu />}
        </button>
      </nav>
    </header>
  );
}

function SectionHeading({ eyebrow, title, description, number }) {
  return (
    <div className="section-heading">
      <div>
        <p className="eyebrow"><span>{number}</span> / {eyebrow}</p>
        <h2>{title}</h2>
      </div>
      {description && <p className="section-description">{description}</p>}
    </div>
  );
}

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
          <span className="visual-index">01 — 04</span>
        </motion.div>
      </div>
      <div className="hero-bottomline">
        <span>PRODUCT ENGINEERING / SYSTEMS / AI</span>
        <a href="#about">Scroll to explore <FiArrowDownRight /></a>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="section-wrap section-block" id="about">
      <SectionHeading number="01" eyebrow="A little about me" title={<>Engineer by craft.<br /><span>Curious by default.</span></>} description="I like working where product thinking meets engineering depth — solving real problems without making the system harder to maintain." />
      <div className="about-layout">
        <Reveal className="about-copy">
          <p className="large-copy">{summary}</p>
          <p className="body-copy">My experience spans product engineering, third-party platform integrations, distributed processing, data architecture, and AI-assisted workflows. I care about clear boundaries, secure execution, useful abstractions, and the details that make software dependable.</p>
          <a className="text-link" href={`mailto:${personalInfo.email}`}>Have a project in mind? Let’s talk <FiArrowUpRight /></a>
        </Reveal>
        <Reveal className="stat-grid" delay={0.12}>
          {highlights.map((item, i) => (
            <div className="stat-card" key={item.label}>
              <span className="stat-number">{item.value}</span>
              <span className="stat-label">{item.label}</span>
              <span className="stat-index">0{i + 1}</span>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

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
      <SectionHeading number="02" eyebrow="Selected work" title={<>A few things I’ve<br /><span>helped bring to life.</span></>} description="A mix of independent work and product engineering. Each project reflects a different part of the problems I enjoy solving." />
      <div className="projects-grid">{projects.map(project => <ProjectCard key={project.number} project={project} />)}</div>
    </section>
  );
}

function Experience() {
  return (
    <section className="section-wrap section-block" id="experience">
      <SectionHeading number="03" eyebrow="The journey" title={<>Experience that<br /><span>shapes the work.</span></>} description="Roles, responsibilities, and the engineering problems I’ve worked on along the way." />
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

function Skills() {
  const icons = [FiCode, FiLayers, FiCpu, FiDatabase, FiGlobe];
  return (
    <section className="section-wrap section-block skills-section" id="skills">
      <SectionHeading number="04" eyebrow="Tools of the trade" title={<>A broad toolkit.<br /><span>Depth where it counts.</span></>} description="Technologies I’ve used to build products, integrate platforms, and operate backend systems." />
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

function Education() {
  return (
    <section className="section-wrap education-strip">
      <div className="education-icon"><FiBriefcase /></div>
      <div><p className="eyebrow">EDUCATION</p><h3>{education.degree}</h3><p>{education.institution}</p></div>
      <span className="education-period">{education.period}</span>
    </section>
  );
}

function Contact() {
  return (
    <section className="contact-section" id="contact">
      <div className="section-wrap contact-inner">
        <Reveal>
          <p className="eyebrow"><span>05</span> / WHAT’S NEXT</p>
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

function Footer() {
  return (
    <footer className="footer section-wrap">
      <a href="#home" className="wordmark">MRK<span className="wordmark-dot">.</span></a>
      <span>Designed & built with care · © {new Date().getFullYear()} {personalInfo.name}</span>
      <a href="#home">Back to top ↑</a>
    </footer>
  );
}

export default function App() {
  return (
    <div className="portfolio-app">
      <Header />
      <main>
        <Hero />
        <About />
        <Projects />
        <Experience />
        <Skills />
        <Education />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
