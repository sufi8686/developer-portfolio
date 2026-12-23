
import './App.css'

function App() {
  return (
    <div className="portfolio">
      {/* Navigation */}
      <nav className="navbar">
        <a href="#" className="logo">S<span>.</span></a>

        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#education">Education</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="nav-actions">
          <a href="/Shaik_Sufian_Resume.pdf" target="_blank" rel="noreferrer" className="resume-link">Resume ↗</a>
          <a href="#contact" className="nav-button">Let's Talk</a>
        </div>
      </nav>

      {/* Hero */}
      <section className="hero">
        <div className="hero-content">
          <span className="eyebrow">
            <span className="status-dot"></span>
            AVAILABLE FOR CONNECTIONS
          </span>

          <h1>
            Hi, I'm <span>Sufian.</span>
            <br />
            I build products
            <br />
            that scale.
          </h1>

          <p>
            Full Stack Developer with 4+ years of experience across
            TypeScript, Node.js, React, microservices, Azure Cloud,
            and AI-powered applications.
          </p>

          <div className="hero-actions">
            <a href="#projects" className="primary-button">
              Explore My Work ↗
            </a>
            <a href="#contact" className="secondary-button">
              Get in Touch
            </a>
            <a href="/Shaik_Sufian_Resume.pdf" download className="secondary-button">
              Download Résumé
            </a>
          </div>

          <div className="social-links">
            <a href="https://github.com/sufi8686" target="_blank" rel="noreferrer">GitHub ↗</a>
            <span>·</span>
            <a href="https://www.linkedin.com/in/sufian-shaik-6151341b0/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-glow"></div>
          <div className="portrait-stage">
            <div className="portrait-ring"></div>
            <img className="hero-portrait" src="/sufian-shaik-profile.png" alt="Portrait of Shaik Sufian" />
            <div className="portrait-caption">
              <span>FULL STACK DEVELOPER</span>
              <strong>Shaik Sufian</strong>
            </div>
          </div>
          <div className="floating-tag">✦ Open to opportunities</div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="section">
        <span className="section-label">01 / ABOUT ME</span>
        <div className="about-layout">
          <div className="about-copy">
            <h2>A little about <span>myself.</span></h2>
            <p className="section-description">
              I am a Full Stack Developer based in Hyderabad, focused on
              building secure, scalable, and maintainable applications.
              My work spans enterprise logistics platforms and AI-enabled
              law enforcement systems, with hands-on experience across
              frontend, backend, cloud infrastructure, and automation.
            </p>
            <div className="about-highlights">
              <div>
                <strong>4+</strong>
                <span>Years of experience</span>
              </div>
              <div>
                <strong>Full Stack</strong>
                <span>Frontend to cloud</span>
              </div>
              <div>
                <strong>AI</strong>
                <span>Practical integration</span>
              </div>
            </div>
          </div>
          <div className="about-visual" aria-label="Developer profile code">
            <div className="code-card">
              <div className="code-header">
                <span></span><span></span><span></span>
                <p>developer.js</p>
              </div>
              <div className="code-content">
                <p><span className="purple">const</span> developer = {'{'}</p>
                <p className="indent">name: <span className="green">'Sufian'</span>,</p>
                <p className="indent">role: <span className="green">'Full Stack Developer'</span>,</p>
                <p className="indent">stack: <span className="green">'Node.js + React'</span>,</p>
                <p className="indent">focus: <span className="green">'AI & Microservices'</span>,</p>
                <p className="indent">location: <span className="green">'Hyderabad, India'</span></p>
                <p>{'}'}</p>
                <br />
                <p><span className="purple">function</span> <span className="blue">buildFuture</span>() {'{'}</p>
                <p className="indent">return <span className="green">'Ideas into impact'</span></p>
                <p>{'}'}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="section">
        <span className="section-label">02 / TECHNOLOGIES</span>
        <h2>My technical <span>toolkit.</span></h2>

        <div className="skills-grid">
          <div className="skill-card">
            <h3>Backend</h3>
            <p>Node.js · NestJS · GraphQL · REST APIs · FastAPI</p>
          </div>
          <div className="skill-card">
            <h3>Frontend</h3>
            <p>React · JavaScript · TypeScript · HTML · CSS</p>
          </div>
          <div className="skill-card">
            <h3>Data</h3>
            <p>PostgreSQL · MSSQL · TypeORM · Kafka</p>
          </div>
          <div className="skill-card">
            <h3>Cloud</h3>
            <p>Microsoft Azure · Docker · Kubernetes · Azure Container Apps</p>
          </div>
          <div className="skill-card">
            <h3>Quality</h3>
            <p>Jest · Cypress · CI/CD · Testing · Code Coverage</p>
          </div>
          <div className="skill-card">
            <h3>AI & Collaboration</h3>
            <p>GPT Integrations · Cursor · GitHub · Jira · Confluence · Claude </p>
          </div>
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="section">
        <span className="section-label">03 / EXPERIENCE</span>
        <h2>My professional <span>journey.</span></h2>

        <div className="experience-card current-experience">
          <div className="experience-main">
            <div className="experience-heading">
              <div>
                <h3>Software Engineering Role</h3>
                <p>Accenture · Hyderabad, India</p>
              </div>
              <span className="experience-tag">June 29, 2026 – Present</span>
            </div>
            <p className="project-name">Current project details coming soon</p>
            <p className="experience-placeholder">
              Applying full-stack engineering experience to new enterprise
              challenges. Project details and responsibilities will be added.
            </p>
          </div>
        </div>

        <div className="experience-card">
          <div className="experience-main">
            <div className="experience-heading">
              <div>
                <h3>Senior Software Engineer</h3>
                <p>Centific Global Technologies Inc. · Hyderabad, India</p>
              </div>
              <span className="experience-tag muted-tag">March 2025 – June 2026</span>
            </div>
            <p className="project-name">AI-Powered Law Enforcement Management Platform</p>
            <ul className="experience-list">
              <li>Built secure evidence workflows with Azure Blob Storage, GPT-based search, and role-based access.</li>
              <li>Delivered AI video analytics for plate recognition, crowd counting, vehicle detection, and multi-camera monitoring.</li>
              <li>Used MQTT, Docker, Kubernetes, and Azure Container Apps for real-time, cloud-native deployments.</li>
              <li>Generated Figma-to-React interfaces with Cursor AI for faster, production-grade delivery.</li>
            </ul>
          </div>
        </div>

        <div className="experience-card">
          <div className="experience-main">
            <div className="experience-heading">
              <div>
                <h3>Software Engineer</h3>
                <p>Centific Global Technologies Inc. · Hyderabad, India</p>
              </div>
              <span className="experience-tag muted-tag">April 2022 – February 2025</span>
            </div>
            <p className="project-name">Mastery Logistics Systems Company</p>
            <ul className="experience-list">
              <li>Developed asset management microservices for driver, trailer, and power-unit domains.</li>
              <li>Improved frontend-backend communication by 30% through GraphQL integrations.</li>
              <li>Optimized MSSQL storage and retrieval operations, achieving a 25% performance gain.</li>
              <li>Improved inter-service reliability by 35% using Kafka and reached 95% test coverage with Jest and Cypress.</li>
            </ul>
          </div>
        </div>

        <div className="impact-grid">
          <div className="impact-card">
            <strong>30%</strong>
            <span>Communication efficiency gain</span>
          </div>
          <div className="impact-card">
            <strong>60%</strong>
            <span>Evidence processing time reduction</span>
          </div>
          <div className="impact-card">
            <strong>95%</strong>
            <span>AI plate recognition accuracy</span>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="section">
        <span className="section-label">04 / SELECTED WORK</span>
        <h2>Things I've <span>built.</span></h2>

        <div className="project-card">
          <div className="project-number">01</div>
          <div>
            <h3>AI-Powered Evidence Platform</h3>
            <p>Secure law enforcement system with evidence chat, video analytics, live alerts, and role-based access.</p>
            <div className="project-tags">
              <span>React</span><span>Node.js</span><span>Azure</span><span>GPT</span><span>FastAPI</span>
            </div>
          </div>
          <span aria-hidden="true">↗</span>
        </div>

        <div className="project-card">
          <div className="project-number">02</div>
          <div>
            <h3>Logistics Asset Microservices</h3>
            <p>Asset management platform for driver, trailer, and power-unit operations across distributed services.</p>
            <div className="project-tags">
              <span>TypeScript</span><span>NestJS</span><span>GraphQL</span><span>MSSQL</span><span>Kafka</span>
            </div>
          </div>
          <span aria-hidden="true">↗</span>
        </div>

        <div className="project-card">
          <div className="project-number">03</div>
          <div>
            <h3>Developer Portfolio</h3>
            <p>A focused personal portfolio designed to showcase engineering depth, product impact, and creative direction.</p>
            <div className="project-tags">
              <span>React</span><span>JavaScript</span><span>CSS</span>
            </div>
          </div>
          <a href="https://github.com/sufi8686" target="_blank" rel="noreferrer" aria-label="View GitHub">↗</a>
        </div>
      </section>

      <section id="education" className="section education-section">
        <span className="section-label">05 / EDUCATION</span>
        <h2>Academic <span>foundation.</span></h2>
        <div className="education-grid">
          <div className="education-card">
            <span className="education-year">2023 – 2025</span>
            <h3>M.B.A in Marketing and Human Resources</h3>
            <p>Vikrama Simhapuri University, Nellore</p>
          </div>
          <div className="education-card">
            <span className="education-year">2018 – 2022</span>
            <h3>B.Tech in Electronics and Communication Engineering</h3>
            <p>Jawaharlal Nehru Technological University, Anantapur</p>
          </div>
        </div>
      </section>

      <section className="section recognition-section">
        <span className="section-label">06 / RECOGNITION</span>
        <h2>Work recognized <span>by teams.</span></h2>
        <div className="recognition-grid recognition-grid-two">
          <div className="recognition-card">
            <span>★</span>
            <h3>Star Award</h3>
            <p>2024 Q3, 2025 Q1, and 2025 Q2 for scalable microservices, AI integration, and critical delivery.</p>
          </div>
          <div className="recognition-card">
            <span>★</span>
            <h3>High Five Award</h3>
            <p>2023 Q2 for exceptional teamwork and going beyond expectations.</p>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="section contact-section">
        <span className="section-label">07 / GET IN TOUCH</span>
        <h2>Have an idea? Let's <span>talk.</span></h2>
        <p>Open to Full Stack, backend, cloud, and AI-focused opportunities in Hyderabad or remote teams.</p>
        <a href="mailto:sufi3135@gmail.com" className="primary-button">
          Say Hello ↗
        </a>
        <a href="https://github.com/sufi8686" className="contact-github">
          github.com/sufi8686 ↗
        </a>
      </section>

      <footer>
        <p>© 2026 Sufian. Built with React.</p>
        <a href="#">Back to top ↑</a>
      </footer>
    </div>
  )
}

export default App
