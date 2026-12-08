import { useEffect, useState } from 'react'
import './App.css'

const publicAsset = (path) => `${import.meta.env.BASE_URL}${path}`

const profile = {
  name: 'Suma Anupoju',
  email: 'anupsuma818@gmail.com',
  phone: '+91 63022 80499',
  location: 'Hyderabad, Telangana, India',
  github: 'https://github.com/Anupoju-Suma',
  linkedin: 'https://www.linkedin.com/in/anupoju-suma-040771320',
  leetcode: 'https://leetcode.com/u/Anup_Suma/',
  photo: publicAsset('profile-suma.webp'),
  resumeDownloadUrl: publicAsset('resume-suma-anupoju.pdf'),
  resumeViewUrl: publicAsset('resume-suma-anupoju.pdf'),
}

const education = [
  {
    date: '2022 — 2026',
    credential: 'B.Tech, Data Science & Artificial Intelligence',
    institution: 'ICFAI Tech, Hyderabad',
    result: '9.3 CGPA / 10',
  },
]

const skillGroups = [
  {
    title: 'Programming',
    items: ['Python'],
  },
  {
    title: 'Frontend',
    items: ['HTML5', 'CSS3'],
  },
  {
    title: 'Tools & platforms',
    items: ['Git', 'GitHub', 'VS Code', 'MySQL', 'AWS'],
  },
]

const projects = [
  {
    number: '01',
    category: 'Predictive analytics',
    title: 'Customer Churn Risk Scoring System',
    githubUrl: 'https://github.com/Anupoju-Suma/Customer-Churn-Risk-Scoring-System',
    demoUrl: '',
    image: publicAsset('project-churn.svg'),
    imageAlt: 'Illustrated customer analytics dashboard with churn risk scores',
    description:
      'Built a churn prediction model with Scikit-learn and XGBoost, and developed an interactive Streamlit dashboard after EDA, preprocessing, feature engineering, and model evaluation.',
    stack: ['Python', 'Pandas', 'NumPy', 'scikit-learn', 'XGBoost', 'SHAP', 'Streamlit', 'Plotly'],
  },
  {
    number: '02',
    category: 'Digital image forensics',
    title: 'Image Authenticity Detector',
    githubUrl: 'https://github.com/Anupoju-Suma/Image_Authenticity_Detector',
    demoUrl: '',
    image: publicAsset('project-forensics.svg'),
    imageAlt: 'Illustrated image forensics workspace showing analysis signals',
    description:
      'Developed an image analysis system using EXIF metadata and editing-software detection, with ELA, NLA, and SHA-256 hashing for image integrity analysis.',
    stack: ['Python', 'Streamlit', 'NumPy'],
  },
  {
    number: '03',
    category: 'Educational platform · StriversHere',
    title: 'Online Educational Platform',
    githubUrl: 'https://github.com/Anupoju-Suma/Portfolio',
    demoUrl: 'https://strivershere.vercel.app?_vercel_share=4dfnRKayPiFAM59jmI44C530r7JhnMCU',
    platform: 'Vercel',
    image: publicAsset('project-strivershere.svg'),
    imageAlt: 'Warm-toned preview illustration of an online learning platform',
    description: 'Built and deployed an online educational website using HTML and CSS.',
    stack: ['HTML', 'CSS'],
  },
]

const navigation = [
  ['Home', 'home'],
  ['About Me', 'about'],
  ['Skills', 'skills'],
  ['Projects', 'projects'],
  ['Contact', 'contact'],
]

const skillMarks = {
  Python: 'PY',
  HTML5: 'H5',
  CSS3: 'C3',
  Git: 'GT',
  GitHub: 'GH',
  'VS Code': 'VS',
  MySQL: 'DB',
  AWS: 'AW',
}

function ArrowIcon() {
  return <span aria-hidden="true">↗</span>
}

function SkillLogo({ name }) {
  const mark = skillMarks[name] ?? name.slice(0, 2).toUpperCase()

  return (
    <span className="skill-chip">
      <span className="skill-mark" aria-hidden="true">{mark}</span>
      {name}
    </span>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [showAllProjects, setShowAllProjects] = useState(false)
  const [formStatus, setFormStatus] = useState('')
  const [githubStats, setGithubStats] = useState(null)
  const [githubStatsStatus, setGithubStatsStatus] = useState('loading')
  const [githubStatsReload, setGithubStatsReload] = useState(0)

  useEffect(() => {
    const controller = new AbortController()
    const apiUrl = 'https://api.github.com/users/Anupoju-Suma'

    const loadGitHubStats = async () => {
      try {
        const requestOptions = {
          headers: { Accept: 'application/vnd.github+json' },
          cache: 'no-store',
          signal: controller.signal,
        }
        const [userResponse, repositoriesResponse] = await Promise.all([
          fetch(apiUrl, requestOptions),
          fetch(`${apiUrl}/repos?per_page=100`, requestOptions),
        ])

        if (!userResponse.ok) {
          throw new Error(`GitHub profile request failed (${userResponse.status}).`)
        }
        if (!repositoriesResponse.ok) {
          throw new Error(`GitHub repositories request failed (${repositoriesResponse.status}).`)
        }

        const [user, repositories] = await Promise.all([
          userResponse.json(),
          repositoriesResponse.json(),
        ])
        if (
          typeof user.public_repos !== 'number'
          || typeof user.followers !== 'number'
          || !Array.isArray(repositories)
        ) {
          throw new Error('GitHub returned unexpected profile data.')
        }

        const ownedRepositories = repositories.filter((repository) => !repository.fork)
        const languageCounts = ownedRepositories.reduce((counts, repository) => {
          if (repository.language) {
            counts[repository.language] = (counts[repository.language] ?? 0) + 1
          }
          return counts
        }, {})
        const languageTotal = Object.values(languageCounts).reduce((total, count) => total + count, 0)
        const languages = Object.entries(languageCounts)
          .map(([name, count]) => ({
            name,
            count,
            percentage: Math.round((count / languageTotal) * 100),
          }))
          .sort((first, second) => second.count - first.count || first.name.localeCompare(second.name))

        if (controller.signal.aborted) return

        setGithubStats({
          publicRepositories: user.public_repos,
          stars: ownedRepositories.reduce((total, repository) => total + repository.stargazers_count, 0),
          followers: user.followers,
          languages,
        })
        setGithubStatsStatus('success')
      } catch (error) {
        if (controller.signal.aborted) return

        console.error('Unable to load GitHub profile stats.', error)
        setGithubStatsStatus('error')
      }
    }

    loadGitHubStats()

    return () => controller.abort()
  }, [githubStatsReload])

  const closeMenu = () => setMenuOpen(false)

  const handleContactSubmit = (event) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const name = formData.get('name')
    const email = formData.get('email')
    const message = formData.get('message')
    const subject = encodeURIComponent(`Portfolio message from ${name}`)
    const body = encodeURIComponent(`From: ${name} (${email})\n\n${message}`)

    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
    setFormStatus('Your email app should open with your message ready to send.')
    event.currentTarget.reset()
  }

  return (
    <>
      <header className="site-header">
        <a className="wordmark" href="#home" onClick={closeMenu} aria-label="Suma Anupoju, home">
          Anupoju Suma<span>.</span>
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span>{menuOpen ? 'Close' : 'Menu'}</span>
          <span className="menu-lines" aria-hidden="true"><i /><i /></span>
        </button>
        <nav id="primary-navigation" className={menuOpen ? 'navigation is-open' : 'navigation'} aria-label="Main">
          {navigation.map(([label, id]) => (
            <a key={id} href={`#${id}`} onClick={closeMenu}>{label}</a>
          ))}
          <a className="nav-resume" href={profile.resumeDownloadUrl} download="Suma-Anupoju-Resume.pdf" onClick={closeMenu}>Resume <span aria-hidden="true">↓</span></a>
        </nav>
      </header>

      <main>
        <section className="hero section-shell" id="home">
          <div className="hero-copy">
            <p className="eyebrow"><span className="status-dot" /> Frontend Developer · Data Science & AI</p>
            <h1>
              Suma<br />
              <span>Anupoju.</span>
            </h1>
            <p className="hero-summary">
              I build web applications and technical projects spanning predictive modeling, image authenticity,
              REST API integration, and CRUD workflows. I bring hands-on experience with data preprocessing,
              feature engineering, and interactive dashboards. I&apos;m seeking an entry-level Frontend Developer role.
            </p>
            <div className="hero-actions" id="resume">
              <a className="button button-dark" href={profile.resumeDownloadUrl} download="Suma-Anupoju-Resume.pdf">
                Download resume <span aria-hidden="true">↓</span>
              </a>
              <a className="button button-light" href={profile.resumeViewUrl} target="_blank" rel="noreferrer">
                View resume <ArrowIcon />
              </a>
            </div>
            <div className="hero-socials" aria-label="Social profiles">
              <a href={profile.github} target="_blank" rel="noreferrer">GitHub <ArrowIcon /></a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowIcon /></a>
              <a href={profile.leetcode} target="_blank" rel="noreferrer">LeetCode <ArrowIcon /></a>
            </div>
          </div>
          <aside className="hero-portrait" aria-label="Profile photo">
            <div className="portrait-frame">
              <img className="portrait-image" src={profile.photo} alt="Professional portrait of Suma Anupoju" />
            </div>
          </aside>
          <a className="scroll-cue" href="#about"><span /> Scroll to explore</a>
        </section>

        <section className="intro-strip" aria-label="Profile snapshot">
          <div className="strip-item"><strong>9.3</strong><span>CGPA / 10</span></div>
          <p>Data Science & Artificial Intelligence · ICFAI Tech, Hyderabad · 2022–2026</p>
          
        </section>

        <section className="content-section section-shell about-section" id="about">
          <div className="section-heading">
            <p className="eyebrow">01 / About me</p>
            <h2>Make it useful.<br /><span>Make it thoughtful.</span></h2>
          </div>
          <div className="about-copy">
            <p>
              I&apos;m Suma Anupoju, a Frontend Developer and Data Science & Artificial Intelligence graduate from
              ICFAI Tech, Hyderabad. My projects include predictive modeling, image authenticity analysis, REST API
              integration, and CRUD-based applications.
            </p>
            <div className="education-timeline">
              <p className="eyebrow">Education · Most recent first</p>
              {education.map((item) => (
                <article className="timeline-entry" key={item.credential}>
                  <span className="timeline-dot" />
                  <span className="timeline-date">{item.date}</span>
                  <h3>{item.credential}</h3>
                  <p>{item.institution}</p>
                  <span className="timeline-result">{item.result}</span>
                </article>
              ))}
            </div>
            <div className="certifications">
              <p className="eyebrow">Certifications</p>
              <div className="certificate-row">
                <a className="certificate-link" href="https://drive.google.com/file/d/1m1nLFG9iWjUV5KjtQ2ZFDVRWfe5cr4pZ/view?usp=sharing" target="_blank" rel="noreferrer">
                  Acquiring Data <ArrowIcon />
                </a>
                <span>NASSCOM · 2023</span>
              </div>
              <div className="certificate-row">
                <a className="certificate-link" href="https://drive.google.com/file/d/1to_D04yHv7lAqaMagWZ-1Fkuf6scDyT0/view?usp=sharing" target="_blank" rel="noreferrer">
                  EDA <ArrowIcon />
                </a>
                <span>NASSCOM · 2023</span>
              </div>
            </div>
          </div>
        </section>

        <section className="content-section skills-section" id="skills">
          <div className="section-shell">
            <div className="section-heading">
              <p className="eyebrow">02 / Skills & tools</p>
              <h2>Skills for the<br /><span>work in front of me.</span></h2>
            </div>
            <div className="skill-grid">
              {skillGroups.map((group, index) => (
                <article className="skill-group" key={group.title}>
                  <span className="skill-number">0{index + 1}</span>
                  <h3>{group.title}</h3>
                  <div className="skill-list">
                    {group.items.map((name) => <SkillLogo key={name} name={name} />)}
                  </div>
                </article>
              ))}
            </div>
            <p className="skills-note">Soft skills: communication, problem solving, teamwork, adaptability, and attention to detail.</p>
          </div>
        </section>

        <section className="content-section projects-section" id="projects">
          <div className="section-shell">
            <div className="projects-heading">
              <div className="section-heading">
                <p className="eyebrow">03 / Selected projects</p>
                <h2>Built to learn.<br /><span>Made to be useful.</span></h2>
              </div>
              <p>Predictive analytics, digital image forensics, and an educational platform built with practical, project-focused workflows.</p>
            </div>
            <div className="project-grid">
              {(showAllProjects ? projects : projects.slice(0, 3)).map((project) => (
                <article className="project-card" key={project.number}>
                  {project.githubUrl ? (
                    <a className="project-cover" href={project.githubUrl} target="_blank" rel="noreferrer" aria-label={`View ${project.title} on GitHub`}>
                    <img src={project.image} alt={project.imageAlt} loading="lazy" />
                    <span className="cover-index">{project.number} / PROJECT</span>
                    <span className="cover-arrow" aria-hidden="true">↗</span>
                    </a>
                  ) : (
                    <div className="project-cover">
                      <img src={project.image} alt={project.imageAlt} loading="lazy" />
                      <span className="cover-index">{project.number} / PROJECT</span>
                    </div>
                  )}
                  <div className="project-body">
                    <p className="project-category">{project.category}</p>
                    <h3>{project.title}</h3>
                    <p className="project-description">{project.description}</p>
                    <div className="tag-list">
                      {project.stack.map((item) => <span key={item}>{item}</span>)}
                    </div>
                    <div className="project-actions">
                      {project.githubUrl && (
                        <a className="project-link project-link-primary" href={project.githubUrl} target="_blank" rel="noreferrer">GitHub <ArrowIcon /></a>
                      )}
                      {project.demoUrl && (
                        <a className="project-link" href={project.demoUrl} target="_blank" rel="noreferrer">{project.platform || 'Live demo'} <ArrowIcon /></a>
                      )}
                      {!project.demoUrl && project.platform && (
                        <span className="project-link project-link-pending" aria-label={`${project.platform} deployment URL not supplied`}>{project.platform} project</span>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
            {projects.length > 3 && (
              <button
                className="button button-show-more"
                type="button"
                aria-expanded={showAllProjects}
                onClick={() => setShowAllProjects(!showAllProjects)}
              >
                {showAllProjects ? 'Show fewer projects' : 'View more projects'}
              </button>
            )}
          </div>
        </section>

        <section className="github-section content-section section-shell" id="github">
          <div className="projects-heading">
            <div className="section-heading">
              <p className="eyebrow">04 / GitHub activity</p>
              <h2>Learning in<br /><span>public.</span></h2>
            </div>
            <a className="text-link" href={profile.github} target="_blank" rel="noreferrer">Visit GitHub <ArrowIcon /></a>
          </div>
          <div className="github-stats" aria-live="polite">
            {githubStatsStatus === 'loading' && (
              <p className="github-stats-message" role="status">Loading live GitHub stats…</p>
            )}
            {githubStatsStatus === 'error' && (
              <div className="github-stats-message" role="alert">
                <p>Live GitHub stats are unavailable right now.</p>
                <button
                  className="github-stats-retry"
                  type="button"
                  onClick={() => {
                    setGithubStatsStatus('loading')
                    setGithubStatsReload((reload) => reload + 1)
                  }}
                >
                  Try again
                </button>
              </div>
            )}
            {githubStatsStatus === 'success' && githubStats && (
              <>
                <div className="github-stats-card">
                  <div className="github-stats-heading">
                    <h3>Profile overview</h3>
                    <span>Live from GitHub</span>
                  </div>
                  <div className="github-metrics">
                    <div><strong>{githubStats.publicRepositories}</strong><span>Public repositories</span></div>
                    <div><strong>{githubStats.stars}</strong><span>Stars on owned repositories</span></div>
                    <div><strong>{githubStats.followers}</strong><span>Followers</span></div>
                  </div>
                </div>
                <div className="github-stats-card github-languages">
                  <div className="github-stats-heading">
                    <h3>Primary languages</h3>
                    <span>By repository</span>
                  </div>
                  {githubStats.languages.length > 0 ? (
                    <ul className="github-language-list">
                      {githubStats.languages.map((language) => (
                        <li key={language.name}>
                          <span className="github-language-name">{language.name}</span>
                          <span
                            className="github-language-track"
                            role="img"
                            aria-label={`${language.percentage}% of repositories`}
                          >
                            <span style={{ width: `${language.percentage}%` }} />
                          </span>
                          <span className="github-language-count">
                            {language.count} {language.count === 1 ? 'repository' : 'repositories'}
                          </span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="github-language-empty">No language data in public repositories.</p>
                  )}
                </div>
              </>
            )}
          </div>
          <div className="calendar-panel">
            <div className="calendar-heading"><h3>Contribution calendar</h3><span>Recent GitHub activity</span></div>
            <div className="calendar-scroll" tabIndex={0} aria-label="Scroll horizontally to view the full GitHub contribution calendar">
              <img
                className="github-calendar"
                src="https://ghchart.rshah.org/8c6a4a/Anupojusuma"
                alt="GitHub contribution calendar for Anupojusuma"
                loading="lazy"
              />
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="section-shell contact-layout">
            <div className="contact-copy">
              <p className="eyebrow">05 / Contact</p>
              <h2>Let&apos;s make<br />something matter.</h2>
              <p className="contact-intro">Open to entry-level opportunities, thoughtful collaborations, and conversations about building useful products.</p>
            </div>
            <div className="contact-info">
              <a className="contact-email" href={`mailto:${profile.email}`}>{profile.email} <ArrowIcon /></a>
              <div className="contact-details">
                <a href={`tel:${profile.phone.replace(/[^\d+]/g, '')}`}>{profile.phone}</a>
                <span>{profile.location}</span>
              </div>
              <div className="contact-socials">
                <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowIcon /></a>
                <a href={profile.github} target="_blank" rel="noreferrer">GitHub <ArrowIcon /></a>
                <a href={profile.leetcode} target="_blank" rel="noreferrer">LeetCode <ArrowIcon /></a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer section-shell">
        <a className="wordmark" href="#home">Anupoju Suma<span>.</span></a>
        
        <a href="#home">Back to top ↑</a>
      </footer>
    </>
  )
}

export default App
