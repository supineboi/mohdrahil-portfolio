import Reveal from '../ui/Reveal';
import SectionHeading from '../ui/SectionHeading';
import { education } from '../../data/resumeData';

const educationStages = [
  { type: 'college', label: 'UNIVERSITY' },
  { type: 'senior', label: '12TH GRADE' },
  { type: 'school', label: '10TH GRADE' },
];

function EducationArtwork({ type }) {
  if (type === 'college') {
    return (
      <svg className="education-illustration" viewBox="0 0 360 190" aria-hidden="true">
        <circle cx="180" cy="91" r="75" fill="var(--education-accent)" opacity=".13" />
        <path d="M42 157h276M71 148V94h218v54M59 95l120-53 122 53H59Z" fill="var(--panel)" stroke="var(--accent-violet)" strokeWidth="3" />
        <path d="M94 105v39m41-39v39m42-39v39m42-39v39m41-39v39" stroke="var(--accent-cyan)" strokeWidth="6" />
        <path d="M154 160c3-31 12-45 28-45s25 14 28 45" fill="var(--accent-violet)" />
        <circle cx="182" cy="91" r="17" fill="#d99a75" />
        <path d="m165 87 3-15 14-7 15 7 3 15-9-7h-17l-9 7Z" fill="#28242c" />
        <path d="m152 73 31-12 32 12-32 12-31-12Z" fill="var(--accent)" stroke="var(--panel)" strokeWidth="2" />
        <path d="M209 156c13-8 21-17 25-28l11 5c-4 14-13 27-28 36" fill="var(--accent-violet)" />
        <rect x="235" y="124" width="34" height="9" rx="2" transform="rotate(22 235 124)" fill="var(--panel-raised)" stroke="var(--accent)" strokeWidth="2" />
      </svg>
    );
  }

  if (type === 'senior') {
    return (
      <svg className="education-illustration" viewBox="0 0 360 190" aria-hidden="true">
        <circle cx="184" cy="94" r="72" fill="var(--education-accent)" opacity=".13" />
        <path d="M51 159h258M70 149V75h220v74" fill="var(--panel)" stroke="var(--accent-violet)" strokeWidth="3" />
        <path d="M82 88h196M95 103h40m18 0h40m18 0h42" stroke="var(--line)" strokeWidth="4" />
        <path d="M144 162c2-32 14-47 36-47s34 15 36 47" fill="var(--accent-cyan)" />
        <circle cx="180" cy="87" r="20" fill="#d99a75" />
        <path d="M160 84c1-18 9-27 22-27 14 0 21 10 20 26l-8-8-22 1-12 8Z" fill="#302831" />
        <path d="m168 114 12 16 12-16 11 8-7 40h-32l-7-40 11-8Z" fill="var(--panel-raised)" />
        <path d="m180 130 6 7-6 21-6-21 6-7Z" fill="var(--accent)" />
        <rect x="92" y="125" width="37" height="26" rx="2" transform="rotate(-8 92 125)" fill="var(--accent)" />
        <path d="M99 132h24m-22 7h18" stroke="var(--panel-raised)" strokeWidth="2" />
        <rect x="234" y="125" width="35" height="27" rx="2" transform="rotate(7 234 125)" fill="var(--accent-violet)" />
        <path d="M241 134h20m-19 7h15" stroke="var(--panel-raised)" strokeWidth="2" />
      </svg>
    );
  }

  return (
    <svg className="education-illustration" viewBox="0 0 360 190" aria-hidden="true">
      <circle cx="181" cy="94" r="72" fill="var(--education-accent)" opacity=".13" />
      <path d="M49 158h262M69 148V92h220v56M56 93l123-47 125 47H56Z" fill="var(--panel)" stroke="var(--accent-cyan)" strokeWidth="3" />
      <path d="M95 105h38v31H95zm132 0h38v31h-38z" fill="var(--panel-soft)" stroke="var(--line)" strokeWidth="2" />
      <path d="M156 161c2-30 11-44 25-44s23 14 25 44" fill="var(--accent)" />
      <path d="M151 143c-14-4-23 2-27 17l13 7 16-10m43-14c14-4 23 2 27 17l-13 7-16-10" fill="var(--accent-violet)" />
      <circle cx="181" cy="91" r="17" fill="#d99a75" />
      <path d="M164 89c0-17 6-26 18-26 13 0 19 10 18 26l-7-7h-22l-7 7Z" fill="#302831" />
      <path d="m161 117 20 16 20-16 8 7-7 39h-42l-7-39 8-7Z" fill="var(--panel-raised)" />
      <path d="m181 133 6 6-6 18-6-18 6-6Z" fill="var(--accent-cyan)" />
      <path d="M125 91h18m73 0h18" stroke="var(--accent)" strokeWidth="3" />
    </svg>
  );
}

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
            <div className={`education-art education-art-${educationStages[index].type}`}>
              <span className="education-art-label">{educationStages[index].label}</span>
              <EducationArtwork type={educationStages[index].type} />
            </div>
            <div className="education-entry-copy">
              <div className="education-entry-meta">
                <span className="education-index">0{index + 1}</span>
                <span className="education-period">{entry.period}</span>
              </div>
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
