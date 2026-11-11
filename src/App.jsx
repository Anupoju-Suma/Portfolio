import { useState } from 'react'
import './App.css'

const emailAddress = 'anupsuma818@gmail.com'
const emailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${emailAddress}`

const skillGroups = [
  { title: 'Frontend', skills: ['HTML5', 'CSS3', 'React'] },
  { title: 'Programming & data', skills: ['Python', 'SQL', 'Pandas', 'NumPy'] },
  { title: 'Tools & platforms', skills: ['Git', 'GitHub', 'VS Code', 'AWS'] },
  { title: 'Methods', skills: ['REST APIs', 'Data preprocessing', 'Feature engineering', 'EDA'] },
]

const projects = [
  {
    number: '01',
    category: 'Predictive analytics',
    title: 'Customer Churn Risk Scoring System',
    githubUrl: 'https://github.com/Anupojusuma/Customer-Churn-Risk-Scoring-System',
    description:
      'A predictive modeling project that explores customer churn and presents risk insights in an interactive dashboard.',
    stack: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'XGBoost', 'Streamlit', 'SHAP', 'Plotly'],
    points: [
      'Performed exploratory analysis, preprocessing, feature engineering, and model evaluation.',
      'Built a churn prediction model and an interactive Streamlit dashboard.',
    ],
  },
  {
    number: '02',
    category: 'Digital image forensics',
    title: 'Image Authenticity Detector',
    githubUrl: 'https://github.com/Anupojusuma/Image_Authenticity_Detector',
    description:
      'An image analysis tool that combines metadata and image-integrity signals to help assess image authenticity.',
    stack: ['Python', 'Streamlit', 'NumPy', 'ExifRead'],
    points: [
      'Implemented Error Level Analysis, noise-level analysis, and SHA-256 hashing.',
      'Created an interactive dashboard that reports image authenticity scores.',
    ],
  },
]

const navigation = [
  ['About', 'about'],
  ['Skills', 'skills'],
  ['Experience', 'experience'],
  ['Projects', 'projects'],
  ['Education', 'education'],
  ['Contact', 'contact'],
]

function ArrowIcon() {
  return <span aria-hidden="true">↗</span>
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <header className="site-header">
        <a className="wordmark" href="#home" onClick={closeMenu} aria-label="Suma Anupoju, home">
          SA<span>.</span>
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span>{menuOpen ? 'Close' : 'Menu'}</span>
          <span className="menu-lines" aria-hidden="true">
            <i />
            <i />
          </span>
        </button>
        <nav id="primary-navigation" className={menuOpen ? 'navigation is-open' : 'navigation'}>
          {navigation.map(([label, id]) => (
            <a key={id} href={`#${id}`} onClick={closeMenu}>
              {label}
            </a>
          ))}
          <a className="nav-contact" href="#contact" onClick={closeMenu}>
            Let&apos;s talk <ArrowIcon />
          </a>
        </nav>
      </header>

      <main>
        <section className="hero section-shell" id="home">
          <div className="hero-copy">
            <p className="eyebrow"><span className="status-dot" /> Available for entry-level opportunities</p>
            <h1>
              Hi, I&apos;m Suma.
              <br />
              I build <span>thoughtful</span>
              <br />
              digital experiences.
            </h1>
            <p className="hero-summary">
              Frontend developer with a foundation in React and a curiosity for turning data and ideas into useful,
              intuitive web experiences.
            </p>
            <div className="hero-actions">
              <a className="button button-dark" href="#projects">
                Explore my work <ArrowIcon />
              </a>
              <a className="text-link" href="/resume-suma-anupoju.docx" download>
                Download resume <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>
          <aside className="hero-card" aria-label="Profile highlights">
            <div className="hero-card-top">
              <span className="card-index">PORTFOLIO</span>
              <span className="card-spark" aria-hidden="true"></span>
            </div>
            <div className="monogram" aria-hidden="true">S<span>A</span></div>
            <div className="hero-card-bottom">
              <span>Based in Hyderabad, India</span>
              <span>CS undergraduate · 2026</span>
            </div>
          </aside>
          <a className="scroll-cue" href="#about"><span /> Scroll to explore</a>
        </section>

        <section className="intro-strip" aria-label="Profile summary">
          <div><strong>9.3</strong><span>CGPA / 10</span></div>
          <p>Computer Science student blending frontend development with hands-on data and machine learning projects.</p>
          <span className="strip-mark" aria-hidden="true"></span>
        </section>

        <section className="content-section section-shell about-section" id="about">
          <div className="section-heading">
            <p className="eyebrow">01 / A little about me</p>
            <h2>Curious by nature.<br /><span>Intentional by design.</span></h2>
          </div>
          <div className="about-copy">
            <p>
              I&apos;m a Computer Science student at ICFAI Tech, Hyderabad, with a strong academic foundation and a
              growing focus on frontend development. I enjoy building clear, interactive experiences and exploring
              how data can make products more useful.
            </p>
            <p>
              Through project work, I&apos;ve explored predictive modeling, image analysis, and dashboard development.
              I&apos;m now looking to bring that problem-solving mindset to a frontend team and keep learning by
              shipping thoughtful work.
            </p>
            <a className="text-link" href={emailComposeUrl} target="_blank" rel="noreferrer">
              Say hello <ArrowIcon />
            </a>
          </div>
        </section>

        <section className="content-section skills-section" id="skills">
          <div className="section-shell">
            <div className="section-heading">
              <p className="eyebrow">02 / What I work with</p>
              <h2>A practical toolkit<br /><span>for building and learning.</span></h2>
            </div>
            <div className="skill-grid">
              {skillGroups.map((group, index) => (
                <article className="skill-group" key={group.title}>
                  <span className="skill-number">0{index + 1}</span>
                  <h3>{group.title}</h3>
                  <ul>
                    {group.skills.map((skill) => <li key={skill}>{skill}</li>)}
                  </ul>
                </article>
              ))}
            </div>
            <p className="skills-note">
              Also: communication, problem solving, teamwork, adaptability, and attention to detail.
            </p>
          </div>
        </section>

        <section className="content-section experience-section section-shell" id="experience">
          <div className="section-heading">
            <p className="eyebrow">03 / Experience</p>
            <h2>Learning through<br /><span>hands-on projects.</span></h2>
          </div>
          <div className="experience-card">
            <div className="experience-meta"><span>INTERNSHIPS</span><span>2022 — 2026</span></div>
            <h3>Ready for my first opportunity</h3>
            <p>
              Internship experience wasn&apos;t listed in the resume I received. I&apos;m currently seeking an entry-level
              frontend role where I can contribute, learn from a team, and grow as a developer.
            </p>
            <a className="text-link" href={emailComposeUrl} target="_blank" rel="noreferrer">
              Get in touch <ArrowIcon />
            </a>
          </div>
        </section>

        <section className="content-section projects-section" id="projects">
          <div className="section-shell">
            <div className="projects-heading">
              <div className="section-heading">
                <p className="eyebrow">04 / Selected projects</p>
                <h2>Ideas made<br /><span>interactive.</span></h2>
              </div>
              <p>Explorations in predictive analytics, image forensics, and approachable data experiences.</p>
            </div>
            <div className="project-list">
              {projects.map((project) => (
                <article className="project-card" key={project.number}>
                  <div className="project-number">{project.number}</div>
                  <div className="project-main">
                    <p className="project-category">{project.category}</p>
                    <h3>{project.title}</h3>
                    <p className="project-description">{project.description}</p>
                    <ul className="project-points">
                      {project.points.map((point) => <li key={point}>{point}</li>)}
                    </ul>
                    <div className="tag-list">
                      {project.stack.map((item) => <span key={item}>{item}</span>)}
                    </div>
                  </div>
                  <div className="project-link-wrap">
                    {project.githubUrl ? (
                      <a
                        className="project-link"
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                      >
                        View on GitHub <ArrowIcon />
                      </a>
                    ) : (
                      <span className="project-link-note">Add GitHub URL in projects above</span>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="content-section education-section section-shell" id="education">
          <div className="section-heading">
            <p className="eyebrow">05 / Education</p>
            <h2>Building a strong<br /><span>foundation.</span></h2>
          </div>
          <div className="education-content">
            <article className="education-card">
              <div className="education-top"><span>2022 — 2026</span><span>Hyderabad, India</span></div>
              <h3>B.Tech in Computer Science</h3>
              <p>ICFAI Tech, Hyderabad</p>
              <div className="education-score"><strong>9.3</strong><span>CGPA / 10</span></div>
            </article>
            <div className="certifications">
              <p className="eyebrow">Certifications</p>
              <div className="certificate-row">
                <a
                  className="certificate-link"
                  href="https://drive.google.com/file/d/1m1nLFG9iWjUV5KjtQ2ZFDVRWfe5cr4pZ/view?usp=sharing"
                  target="_blank"
                  rel="noreferrer"
                >
                  Acquiring Data <ArrowIcon />
                </a>
                <span>NASSCOM · 2023</span>
              </div>
              <div className="certificate-row">
                <a
                  className="certificate-link"
                  href="https://drive.google.com/file/d/1to_D04yHv7lAqaMagWZ-1Fkuf6scDyT0/view?usp=sharing"
                  target="_blank"
                  rel="noreferrer"
                >
                  Exploratory Data Analysis <ArrowIcon />
                </a>
                <span>NASSCOM · 2023</span>
              </div>
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="section-shell contact-inner">
            <p className="eyebrow">06 / Contact</p>
            <h2>Have something<br />good in mind?</h2>
            <p className="contact-intro">I&apos;m open to entry-level frontend opportunities, project collaborations, and conversations.</p>
            <a className="contact-email" href={emailComposeUrl} target="_blank" rel="noreferrer">
              {emailAddress} <ArrowIcon />
            </a>
            <div className="contact-details">
              <a href="tel:+916302280499">+91 63022 80499</a>
              <span>Hyderabad, Telangana, India</span>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer section-shell">
        <a className="wordmark" href="#home">SA<span>.</span></a>
        <span>Designed and built with care · 2026</span>
        <a href="#home">Back to top ↑</a>
      </footer>
    </>
  )
}

export default App
