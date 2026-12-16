import { useRef, useState } from 'react';
import './App.css';

const sections = ['Personal Info', 'Work Experience', 'Skills'];
const swipeThreshold = 50;

const profile = {
  name: 'Mohd Sanusi Yaakub',
  title: 'Senior Full Stack Engineer | Technical Lead | Solution Architect',
  location: 'Malaysia',
  phone: '+60 13-262 1641',
  email: 'sanusi87@gmail.com',
  linkedin: 'https://www.linkedin.com/in/sanusi87',
  summary:
    'Senior Full Stack Engineer with over 13 years of experience designing, developing, and deploying enterprise web and mobile applications, cloud infrastructure, and AI-powered solutions. Experienced leading technical initiatives across frontend, backend, mobile, databases, cloud, and DevOps, turning business needs into scalable software.',
  education: 'Bachelor of Computer Engineering, Universiti Teknologi Malaysia (2006–2010)',
  languages: 'Malay (Native) · English (Professional Working Proficiency)',
};

const experiences = [
  {
    company: 'TFP Retail Sdn Bhd',
    role: 'Senior Full-stack Developer | E-commerce Technical Manager',
    dates: 'March 2020 – Present',
    highlights: [
      'Leads the development of the Shopify-based commerce platform, backend services, and business integrations.',
      'Designed AWS infrastructure and Shopify/POS inventory synchronization for stock and pricing.',
      'Built React Native commerce and personal shopper applications, plus an internal support and approval platform.',
    ],
  },
  {
    company: 'Trendcell Sdn Bhd',
    role: 'Assistant Technical Manager',
    dates: 'July 2016 – March 2020',
    highlights: [
      'Led development and maintenance of Android picker, rider delivery, cashier, and offline ordering applications.',
      'Handled server deployment, database administration, application development, system maintenance, and production support.',
    ],
  },
  {
    company: 'JenJOBS.com',
    role: 'System Analyst',
    dates: 'July 2013 – July 2016',
    highlights: [
      'Led redevelopment of the recruitment platform, including jobseeker, employer, and admin portals, an Android app, and REST APIs.',
      'Also delivered office management, automated billing, WordPress, and IT infrastructure projects.',
    ],
  },
];

const skillGroups = [
  {
    title: 'Languages & frameworks',
    skills: [
      'Node.js',
      'JavaScript',
      'PHP',
      'Java',
      'React',
      'React Native',
      'Express',
      'Laravel',
      'Yii2',
      'HTML5',
      'CSS3',
      'SQL',
    ],
  },
  {
    title: 'Architecture & APIs',
    skills: [
      'Solution Architecture',
      'System Design',
      'REST APIs',
      'Microservices',
      'Event-driven Systems',
      'OAuth2',
      'JWT',
    ],
  },
  {
    title: 'Cloud & DevOps',
    skills: ['AWS EC2', 'AWS RDS', 'Route 53', 'S3', 'Docker', 'Linux', 'Nginx', 'SSL', 'Git'],
  },
  {
    title: 'Data, platforms & integrations',
    skills: [
      'MariaDB',
      'MySQL',
      'SQL Optimization',
      'Shopify',
      'WordPress',
      'POS Systems',
      'Payment Gateways',
      'WhatsApp API',
    ],
  },
  {
    title: 'AI & automation',
    skills: [
      'Local LLM Deployment',
      'llama.cpp',
      'AI Agents',
      'AI Workflow Orchestration',
      'AI-assisted Automation',
    ],
  },
];

function App() {
  const [activeSection, setActiveSection] = useState('Personal Info');
  const [swipe, setSwipe] = useState(null);
  const pointerStart = useRef(null);

  const getAdjacentSection = (direction) => {
    const currentIndex = sections.indexOf(activeSection);
    return sections[(currentIndex + direction + sections.length) % sections.length];
  };

  const moveSection = (direction) => {
    setSwipe(null);
    setActiveSection(getAdjacentSection(direction));
  };

  const finishSwipe = (event) => {
    if (event.target !== event.currentTarget || event.propertyName !== 'transform') {
      return;
    }

    if (swipe?.phase === 'exit') {
      setActiveSection(swipe.target);
    }
    setSwipe(null);
  };

  const handlePointerDown = (event) => {
    if (event.target.closest('.section-nav') || swipe?.phase === 'exit') {
      pointerStart.current = null;
      return;
    }

    pointerStart.current = { x: event.clientX, y: event.clientY };
  };

  const handlePointerMove = (event) => {
    if (!pointerStart.current) return;

    const deltaX = event.clientX - pointerStart.current.x;
    const deltaY = event.clientY - pointerStart.current.y;
    if (Math.abs(deltaX) <= Math.abs(deltaY) || deltaX === 0) {
      return;
    }

    const direction = deltaX < 0 ? 1 : -1;
    setSwipe({
      direction: deltaX < 0 ? -1 : 1,
      offsetX: deltaX,
      phase: 'drag',
      target: getAdjacentSection(direction),
    });
  };

  const handlePointerUp = (event) => {
    if (!pointerStart.current) return;

    const deltaX = event.clientX - pointerStart.current.x;
    const deltaY = event.clientY - pointerStart.current.y;
    pointerStart.current = null;

    if (Math.abs(deltaX) < swipeThreshold || Math.abs(deltaX) <= Math.abs(deltaY)) {
      if (swipe) setSwipe({ ...swipe, offsetX: 0, phase: 'return' });
      return;
    }

    const direction = deltaX < 0 ? 1 : -1;
    setSwipe({
      direction: deltaX < 0 ? -1 : 1,
      offsetX: deltaX,
      phase: 'exit',
      target: getAdjacentSection(direction),
    });
  };

  return (
    <main
      className="App"
      onPointerCancel={() => {
        pointerStart.current = null;
        if (swipe) setSwipe({ ...swipe, offsetX: 0, phase: 'return' });
      }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onKeyDown={(event) => {
        if (event.key === 'ArrowLeft') {
          event.preventDefault();
          moveSection(-1);
        } else if (event.key === 'ArrowRight') {
          event.preventDefault();
          moveSection(1);
        }
      }}
    >
      <nav className="section-nav" aria-label="Sections">
        {sections.map((section) => (
          <button
            aria-pressed={activeSection === section}
            className={activeSection === section ? 'section-nav-button is-active' : 'section-nav-button'}
            key={section}
            onClick={() => {
              setSwipe(null);
              setActiveSection(section);
            }}
            type="button"
          >
            {section}
          </button>
        ))}
      </nav>

      {sections.map((section, index) => (
        <section
          aria-hidden={activeSection !== section}
          aria-labelledby={`section-heading-${index + 1}`}
          className={[
            'full-screen-section',
            `section-${index + 1}`,
            activeSection === section ? 'is-visible' : '',
            swipe?.target === section ? 'is-preview' : '',
            activeSection === section && swipe ? `is-${swipe.phase}` : '',
          ]
            .filter(Boolean)
            .join(' ')}
          key={section}
          onTransitionEnd={finishSwipe}
          style={
            activeSection === section && swipe
              ? {
                  '--swipe-offset':
                    swipe.phase === 'exit'
                      ? `${swipe.direction * 100}vw`
                      : `${swipe.offsetX}px`,
                }
              : undefined
          }
        >
          <div className="section-content">
          <header className="section-heading">
            <p className="section-eyebrow">{section}</p>
            <h1 id={`section-heading-${index + 1}`}>
              {index === 0 ? profile.name : section}
            </h1>
            {index === 0 && <p className="profile-title">{profile.title}</p>}
          </header>

          {index === 0 && (
            <div className="profile-details">
              <p className="profile-summary">{profile.summary}</p>
              <div className="profile-contact" aria-label="Contact information">
                <span>{profile.location}</span>
                <a href={`tel:${profile.phone.replace(/\s/g, '')}`}>{profile.phone}</a>
                <a href={`mailto:${profile.email}`}>{profile.email}</a>
                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                  LinkedIn profile
                </a>
              </div>
              <div className="profile-extras">
                <p><strong>Education</strong>{profile.education}</p>
                <p><strong>Languages</strong>{profile.languages}</p>
              </div>
            </div>
          )}

          {index === 1 && (
            <div className="experience-list">
              {experiences.map((experience) => (
                <article className="experience-card" key={experience.company}>
                  <div className="experience-heading">
                    <div>
                      <h2>{experience.company}</h2>
                      <p className="experience-role">{experience.role}</p>
                    </div>
                    <p className="experience-dates">{experience.dates}</p>
                  </div>
                  <ul>
                    {experience.highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          )}

          {index === 2 && (
            <div className="skill-groups">
              {skillGroups.map((group) => (
                <article className="skill-group" key={group.title}>
                  <h2>{group.title}</h2>
                  <ul className="skill-list">
                    {group.skills.map((skill) => (
                      <li key={skill}>{skill}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          )}
          </div>
          <span className="section-index" aria-hidden="true">
            0{index + 1}
          </span>
        </section>
      ))}
    </main>
  );
}

export default App;
