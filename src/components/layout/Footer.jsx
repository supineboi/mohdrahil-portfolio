import { personalInfo } from '../../data/resumeData';

function Footer() {
  return (
    <footer className="footer section-wrap">
      <a href="#home" className="wordmark">MRK<span className="wordmark-dot">.</span></a>
      <span>Designed & built with care · © {new Date().getFullYear()} {personalInfo.name}</span>
      <a href="#home">Back to top ↑</a>
    </footer>
  );
}

export default Footer;
