
import React, { useEffect, useState, useRef } from 'react';

/* =========================
   PROJECT DATA
========================= */

const projects = [
  {
    n: "01",
    name: "FoundU",
    tag: "Smart Campus Lost & Found · Web + Mobile · AI",
    image: "/projects/foundu.png",
    desc: "FoundU is a campus lost-and-found platform designed to help students report missing belongings, discover possible matches, and recover items through a secure and organized process. It connects students, finders, security staff, and administrators through one centralized platform, with AI-powered assistance supporting the workflow while final decisions remain with human staff.",
    problem: "Students can struggle to report lost belongings, identify possible owners, and safely arrange item collection. FoundU brings reporting, matching, claiming, and handover processes together in one platform.",
    features: [
      "Lost and found item reporting with descriptions and photos",
      "AI-assisted item description and matching suggestions",
      "Evidence-based matching using item type, colour, description, location, and time",
      "Secure ownership verification and claim review",
      "Verification questions and six-digit collection codes",
      "Security desk handovers with staff oversight",
      "Ask FoundU chatbot for item searches and report assistance",
      "Role-based dashboards, notifications, support tickets, and admin analytics"
    ],
    contribution: "My individual component was Found Item Management and the Matching Agent. I worked on managing found-item information and the evidence-based matching workflow. The matching process evaluates item type, colour, description, campus location, and time sequence to identify possible matches and return candidates for review.",
    challenges: [
      "Designing a matching approach that considers several pieces of evidence rather than relying on one description",
      "Handling incomplete or unclear item descriptions",
      "Reducing incorrect match suggestions while keeping useful potential matches visible",
      "Keeping automated suggestions within a human-reviewed claiming and handover process"
    ],
    tech: [
      "ASP.NET Core 8", "React 19", "TypeScript", "Flutter", "PostgreSQL",
      "FastAPI", "LangGraph", "Python", "JWT Authentication", "Docker", "GitHub Actions"
    ],
    url: "https://lnkd.in/gua9qmmZ",
    repo: "https://lnkd.in/gN3BUGuU"
  },
  {
    n: "02",
    name: "Lanka Crafts",
    tag: "Culture · Artisan Marketplace · Web + Mobile",
    image: "/projects/lanka-crafts.png",
    desc: "Lanka Crafts is a digital platform connecting Sri Lankan artisans with travellers interested in traditional handicrafts, local makers, and authentic cultural experiences. It aims to improve the visibility of local craft businesses and make artisan workshops easier to discover and book.",
    problem: "Local artisans may find it difficult to reach travellers and promote their handmade products and cultural workshops. Lanka Crafts gives travellers a central place to discover artisans, explore craft experiences, and connect with local makers.",
    features: [
      "Artisan profiles and craft showcases",
      "Map-based artisan discovery",
      "Workshop booking and scheduling",
      "QR-code booking confirmations",
      "AI chatbot and in-app messaging",
      "Customer reviews and ratings",
      "AI-assisted review summaries",
      "Admin verification and analytics dashboard"
    ],
    contribution: "My contribution focused on Review and Rating Management. This area supports the collection and presentation of customer feedback, helping travellers share their experiences and helping other users make more informed decisions when exploring artisans and workshops.",
    challenges: [
      "Designing a clear review and rating flow for different artisan and workshop experiences",
      "Presenting user feedback in a way that is useful to future travellers",
      "Considering how review summaries can make larger amounts of feedback easier to understand"
    ],
    tech: [
      "React.js", "React Native", "Expo SDK 55", "Node.js", "Express.js",
      "MongoDB Atlas", "Firebase Authentication", "Groq AI"
    ],
    url: "https://lanka-crafts.netlify.app",
    repo: "https://lnkd.in/gakRZfHy"
  },
  {
    n: "03",
    name: "MediQ",
    tag: "Healthcare Discovery · MERN",
    image: "/projects/mediq.png",
    desc: "MediQ is a web-based healthcare discovery platform designed to help Sri Lankan patients find nearby doctors and pharmacies, explore available services, read reviews, and make enquiries without unnecessary travel. It was developed as an academic group project for SE3090 – Software Engineering Frameworks, Assignment 2: Mini Hackathon.",
    problem: "Finding suitable healthcare providers and checking medicine availability can take time, especially before travelling. MediQ brings provider discovery, consultation requests, and medicine enquiries into one convenient platform.",
    features: [
      "Search doctors by specialization and area",
      "Discover nearby pharmacies",
      "View doctor fees, pharmacy opening hours, and contact details",
      "Read reviews and submit ratings and feedback",
      "Send consultation requests to doctors",
      "Make medicine availability enquiries to pharmacies",
      "Dedicated dashboards for doctors and pharmacies to manage requests and listings"
    ],
    contribution: "Contributed to the development of this group project during the SE3090 Mini Hackathon. The team focused on making healthcare discovery and patient enquiries more convenient through a centralized web platform.",
    challenges: [
      "Bringing doctor discovery and pharmacy enquiries into one consistent user experience",
      "Connecting frontend interactions with backend APIs and database records",
      "Designing useful search and enquiry flows for different user roles"
    ],
    tech: [
      "React 19", "Vite", "React Router", "Axios", "Tailwind CSS",
      "Node.js", "Express.js", "MongoDB Atlas", "Mongoose", "JWT", "bcryptjs"
    ],
    url: "https://lnkd.in/gN2TSTbT",
    repo: "https://lnkd.in/gHiGkdSJ"
  }
];

/* =========================
   SKILLS DATA
========================= */

const skills = {
  "Programming Languages": [
    "Java",
    "Python",
    "JavaScript",
    "C++",
    "SQL",
    "HTML",
    "CSS"
  ],

  "Frontend Development": [
    "React.js",
    "HTML",
    "CSS",
    "Tailwind CSS"
  ],

  "Backend Development": [
    "Node.js",
    "Express.js",
    "ASP.NET Core",
    "Spring Boot",
    "REST APIs"
  ],

  "Database": [
    "MySQL",
    "PostgreSQL",
    "MongoDB",
    "MS SQL Server"
  ],

  "Tools": [
    "Git",
    "GitHub",
    "VS Code",
    "IntelliJ IDEA",
    "MongoDB Compass"
  ],

  "Foundations": [
    "Object-Oriented Programming",
    "Data Structures & Algorithms",
    "Software Architecture",
    "Machine Learning Fundamentals"
  ]
};

/* =========================
   MAIN APP
========================= */

function App() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [darkMode, setDarkMode] = useState(false);

  const projectTrackRef = useRef(null);

  /* PROJECT CAROUSEL SCROLL */

  const scrollProjects = (direction) => {
    if (projectTrackRef.current) {
      const card = projectTrackRef.current.querySelector(
        '.project-gallery-card'
      );

      if (card) {
        const styles = window.getComputedStyle(
          projectTrackRef.current
        );

        const gap = parseFloat(styles.columnGap) || 24;

        projectTrackRef.current.scrollBy({
          left: direction * (card.offsetWidth + gap),
          behavior: 'smooth'
        });
      }
    }
  };

  /* REVEAL ANIMATIONS */

  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    document.querySelectorAll('.reveal').forEach(el => {
      obs.observe(el);
    });

    return () => obs.disconnect();
  }, []);

  /* CLOSE PROJECT POPUP WITH ESCAPE */

  useEffect(() => {
    if (!selectedProject) return;

    const handleKeyDown = event => {
      if (event.key === 'Escape') {
        setSelectedProject(null);
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedProject]);

  /* CLOSE MOBILE MENU AFTER NAVIGATION */

  const closeMobileMenu = () => {
    document.querySelector('.nav nav')?.classList.remove('open');
  };

  return (
    <div className={`site-shell ${darkMode ? 'dark-mode' : ''}`}>

      {/* =========================
          NAVIGATION
      ========================= */}

      <header className="nav">

        <a className="brand brand-name" href="#home">
          Hello !
        </a>

        <nav>
          <a href="#about" onClick={closeMobileMenu}>About</a>
          <a href="#skills" onClick={closeMobileMenu}>Skills</a>
          <a href="#projects" onClick={closeMobileMenu}>Projects</a>
          <a href="#education" onClick={closeMobileMenu}>Education</a>

          <a
            href="#contact"
            className="nav-cta"
            onClick={closeMobileMenu}
          >
            Let's connect ↗
          </a>
        </nav>

        <div className="nav-tools">

          <button
            className="theme-toggle"
            type="button"
            onClick={() => setDarkMode(value => !value)}
            aria-label={
              darkMode
                ? 'Switch to light theme'
                : 'Switch to dark theme'
            }
          >
            <span>{darkMode ? '☀' : '☾'}</span>
            <small>{darkMode ? 'LIGHT' : 'DARK'}</small>
          </button>

          <button
            className="menu"
            type="button"
            onClick={() =>
              document.querySelector('.nav nav')?.classList.toggle('open')
            }
            aria-label="Toggle menu"
          >
            ☰
          </button>

        </div>
      </header>

      <main id="home">

        {/* =========================
            HERO SECTION
        ========================= */}

        <section className="hero wrap">

          <div className="hero-copy">

            <div className="eyebrow internship-label">
              <i />
              OPEN TO INTERNSHIP OPPORTUNITIES
            </div>

            <h1 className="hero-name">
              Uthpala<br />
              <em>Wickramarachchi</em>
            </h1>

            <h3 className="hero-role">
              Software Engineering Undergraduate, SLIIT
            </h3>

            <p className="lead">
              Hi, I'm Uthpala Wickramarachchi — passionate software
              engineering student focused on building scalable software
              solutions, exploring modern technologies, and solving
              real-world problems through code.
            </p>

            <div className="actions">

              <a className="button dark" href="#projects">
                Explore my work <span>↗</span>
              </a>

              <a
                className="button cv-button"
                href="/projects/Uthpala-Wickramarachchi-CV.pdf"
                download="Uthpala-Wickramarachchi-CV.pdf"
              >
                Download CV <span>↓</span>
              </a>

              <a
                className="text-link"
                href="mailto:uthpalawickramarachchi@gmail.com"
              >
                Get in touch ↗
              </a>

            </div>
          </div>

          <div className="portrait-wrap">

            <div className="portrait-back" />

            <div className="portrait-frame">
              <img
                className="portrait"
                src="/uthpala.webp"
                alt="Professional portrait of Uthpala Wickramarachchi"
              />
            </div>

            <div className="portrait-note">
              <span />
              <div>
                <b>BSc Software Engineering</b>
                <small>Year 3, Semester 1</small>
              </div>
            </div>

          </div>
        </section>

        {/* =========================
            TICKER
        ========================= */}

        <div className="ticker">
          <div>
            <span>SOFTWARE DEVELOPMENT</span>
            <b>✳</b>
            <span>CREATIVE PROBLEM SOLVING</span>
            <b>✳</b>
            <span>CONTINUOUS LEARNING</span>
            <b>✳</b>
            <span>USER-CENTRED DESIGN</span>
            <b>✳</b>
          </div>
        </div>

        {/* =========================
            ABOUT SECTION
        ========================= */}

        <section id="about" className="section wrap reveal">

          <div className="section-head">
            <span className="eyebrow">01 / A LITTLE ABOUT ME</span>
            <span className="section-line" />
          </div>

          <div className="about-grid">

            <h2>
              A student developer,<br />
              still building with <em>purpose</em>
            </h2>

            <div>

              <p className="body-lg">
                I'm a Software Engineering undergraduate at SLIIT with a passion 
                for web development and building creative, user-friendly software applications.
              </p>

              <p>
                I enjoy working across both frontend and backend development, turning 
                ideas into functional applications. I have hands-on experience with
                technologies such as React.js, JavaScript, Node.js, Express.js, Java, 
                Spring Boot, ASP.NET Core and databases including MongoDB, MySQL and 
                PostgreSQL.

                
              </p>

              <p>
               Through academic and personal projects, I've gained practical experience 
               in developing web applications, building REST APIs, managing databases 
               and solving real-world problems through technology.
              </p>

              <p>
                I'm continuously learning, improving my technical skills and exploring new 
                technologies. I'm particularly interested in software engineering,full-stack development,
                web development and I'm excited to gain industry experience, collaborate
                with development teams and grow.
              </p>
              <p>
                Currently open to Software Engineering, Web Development and Full Stack Development
                internship opportunities.
              </p>

              <a
                className="text-link"
                href="https://www.linkedin.com/in/uthpala-wickramarachchi-595097373"
                target="_blank"
                rel="noreferrer"
              >
                Connect on LinkedIn ↗
              </a>

            </div>
          </div>
        </section>

        {/* =========================
            SKILLS SECTION
        ========================= */}

        <section id="skills" className="section skills-section">

          <div className="wrap reveal">

            <div className="section-head">
              <span className="eyebrow">02 / MY TOOLKIT</span>
              <span className="section-line" />
            </div>

            <h2 className="section-title">
              Tools I work <em>with.</em>
            </h2>

            <div className="skill-grid">

              {Object.entries(skills).map(([category, values]) => (

                <article className="skill-card" key={category}>

                  <span className="skill-index">✳</span>

                  <h3>{category}</h3>

                  <div className="chips">
                    {values.map(skill => (
                      <span key={skill}>{skill}</span>
                    ))}
                  </div>

                </article>

              ))}

            </div>
          </div>
        </section>

        {/* =========================
            PROJECTS CAROUSEL
        ========================= */}

        <section id="projects" className="section projects-section">

          <div className="wrap reveal">

            <div className="section-head">
              <span className="eyebrow">03 / SELECTED WORK</span>
              <span className="section-line" />
            </div>

            <div className="project-title-row">

              <h2 className="section-title">
                Projects with <em>purpose.</em>
              </h2>

              <p>
                A selection of academic and collaborative work where I
                explored ideas and built solutions.
              </p>

            </div>

            {/* CAROUSEL */}

            <div className="project-carousel-wrapper">

              <button
                type="button"
                className="project-arrow"
                onClick={() => scrollProjects(-1)}
                aria-label="Previous project"
              >
                ←
              </button>

              <div
                className="project-gallery"
                ref={projectTrackRef}
              >

                {projects.map(project => (

                  <button
                    type="button"
                    className="project-gallery-card"
                    key={project.name}
                    onClick={() => setSelectedProject(project)}
                    aria-label={`View details about ${project.name}`}
                  >

                    {/* IMAGE */}

                    <div className="project-image-wrap">

                      <img
                        src={project.image}
                        alt={`${project.name} project preview`}
                        className="project-gallery-image"
                      />

                      <div className="project-image-overlay">
                        <span>VIEW PROJECT ↗</span>
                      </div>

                    </div>

                    {/* NAME AND CATEGORY */}

                    <div className="project-gallery-info">

                      <div className="project-gallery-details">
                        <h3>{project.name}</h3>
                        <p>{project.tag}</p>
                      </div>

                      <span className="project-gallery-number">
                        {project.n}
                      </span>

                    </div>

                    {/* TECHNOLOGY TAGS */}

                    <div className="project-gallery-tech">

                      {project.tech.slice(0, 5).map(item => (
                        <span key={item}>{item}</span>
                      ))}

                    </div>

                  </button>

                ))}

              </div>

              <button
                type="button"
                className="project-arrow"
                onClick={() => scrollProjects(1)}
                aria-label="Next project"
              >
                →
              </button>

            </div>
          </div>
        </section>

        {/* =========================
            EDUCATION SECTION
        ========================= */}


{/* EDUCATION & CERTIFICATIONS */}
<section id="education" className="section education-section">
  <div className="wrap reveal">

    <div className="section-head">
      <span className="eyebrow">04 / EDUCATION & CERTIFICATIONS</span>
      <span className="section-line" />
    </div>

    <h2 className="section-title">
      My learning <em>journey.</em>
    </h2>

    <div className="learning-layout">

      {/* LEFT: EDUCATION */}
      <div className="learning-column">
        <h3 className="learning-column-title">Education</h3>

        <div className="education-timeline">

          <article className="education-item">
            <div className="education-marker">✳</div>
            <div className="education-content">
              <span className="education-date">2024 — PRESENT</span>
              <h3>BSc (Hons) in Information Technology</h3>
              <h4>Specialization: Software Engineering</h4>
              <p>SLIIT</p>
              <div className="education-tags">
                <span>Software Engineering</span>
                <span>OOP</span>
                <span>Data Structures</span>
                <span>Database Systems</span>
                <span>Software Architecture</span>
              </div>
            </div>
          </article>

          <article className="education-item">
            <div className="education-marker">✳</div>
            <div className="education-content">
              <span className="education-date">JANUARY — APRIL 2024</span>
              <h3>Diploma of English</h3>
              <p>Britishway English Academy</p>
            </div>
          </article>

          <article className="education-item">
            <div className="education-marker">✳</div>
            <div className="education-content">
              <span className="education-date">2014 — 2022</span>
              <h3>Sujatha Vidyalaya, Matara</h3>
              <p>G.C.E. Advanced Level — Biology Stream (2022)</p>
              <p>G.C.E. Ordinary Level (2019)</p>
            </div>
          </article>

        </div>
      </div>

      {/* RIGHT: CERTIFICATIONS */}
      <div className="learning-column">
        <h3 className="learning-column-title">
          Licences & Certifications
        </h3>

        <div className="certification-grid">

          {[
            ["Front-End Web Development", "University of Moratuwa"],
            ["Python Programming", "University of Moratuwa"],
            ["Full Stack Development", "Simplilearn"],
            ["Web Design for Beginners", "University of Moratuwa"],
            ["Python for Beginners", "University of Moratuwa"],
            ["Create My First Python Program", "UST — Coursera"],
            ["OOP in Java", "Simplilearn"],
            ["Fundamentals of Software Development", "Simplilearn"],
            ["Introduction to Cloud Computing", "Simplilearn"],
            ["Git Training", "Simplilearn"]
          ].map(([name, provider]) => (
            <article className="certification-card" key={name}>
              <span className="certification-icon">✳</span>
              <h3>{name}</h3>
              <p>{provider}</p>
            </article>
          ))}

        </div>
      </div>

    </div>
  </div>
</section>


        {/* =========================
            CONTACT SECTION
        ========================= */}

        <section id="contact" className="contact contact-modern reveal">

          <div className="wrap">

            <div className="contact-heading">

              <span className="contact-eyebrow">
                05 / CONTACT
              </span>

              <h2>
                Open to internships and<br />
                <em>collaborations.</em>
              </h2>

              <p>
                If there's a role, project, or team where I could add value,
                I'd love to hear about it. Reach out through whichever
                channel works best.
              </p>

            </div>

            <div className="contact-card-grid">

              {/* EMAIL */}

              <a
                className="contact-card"
                href="mailto:uthpalawickramarachchi@gmail.com"
              >
                <span className="contact-card-icon">✉</span>

                <div>
                  <small>Email</small>
                  <strong>uthpalawickramarachchi@gmail.com</strong>
                </div>

                <span className="contact-arrow">↗</span>
              </a>

              {/* PHONE */}

              <a
                className="contact-card"
                href="tel:+94771514619"
              >
                <span className="contact-card-icon">♧</span>

                <div>
                  <small>Phone</small>
                  <strong>+94 77 151 4619</strong>
                </div>

                <span className="contact-arrow">↗</span>
              </a>

              {/* GITHUB */}

              <a
                className="contact-card"
                href="https://github.com/uthpalaWAS"
                target="_blank"
                rel="noreferrer"
              >
                <span className="contact-card-icon">⌘</span>

                <div>
                  <small>GitHub</small>
                  <strong>github.com/uthpalaWAS</strong>
                </div>

                <span className="contact-arrow">↗</span>
              </a>

              {/* LINKEDIN */}

              <a
                className="contact-card"
                href="https://www.linkedin.com/in/uthpala-wickramarachchi-595097373"
                target="_blank"
                rel="noreferrer"
              >
                <span className="contact-card-icon">in</span>

                <div>
                  <small>LinkedIn</small>
                  <strong>linkedin.com/in/uthpala-wickramarachchi</strong>
                </div>

                <span className="contact-arrow">↗</span>
              </a>

            </div>
          </div>
        </section>

      </main>

      {/* =========================
          PROJECT DETAILS POPUP
      ========================= */}

      {selectedProject && (

        <div
          className="project-modal-overlay"
          onClick={() => setSelectedProject(null)}
        >

          <div
            className="project-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            onClick={event => event.stopPropagation()}
          >

            <div className="project-modal-header">

              <span>{selectedProject.name}</span>

              <button
                type="button"
                className="project-modal-close"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
              >
                ×
              </button>

            </div>

            <div className="project-modal-content">

              <span className="project-modal-tag">
                {selectedProject.tag}
              </span>

              <h2 id="project-modal-title">
                {selectedProject.name}
              </h2>

              <div className="project-modal-tech">

                {selectedProject.tech.map(item => (
                  <span key={item}>{item}</span>
                ))}

              </div>

              <p>{selectedProject.desc}</p>

              <h3>Problem solved</h3>

              <p>{selectedProject.problem}</p>

              <h3>Key features</h3>

              <ul>
                {selectedProject.features.map((feature, index) => (
                  <li key={index}>{feature}</li>
                ))}
              </ul>

              <h3>My contribution</h3>

              <p>{selectedProject.contribution}</p>

              {selectedProject.challenges?.length > 0 && (
                <>
                  <h3>Challenges faced</h3>
                  <ul className="project-challenges-list">
                    {selectedProject.challenges.map((challenge, index) => (
                      <li key={index}>{challenge}</li>
                    ))}
                  </ul>
                </>
              )}

              <div className="project-modal-links">

                {selectedProject.url && (
                  <a
                    href={selectedProject.url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    View live project ↗
                  </a>
                )}

                {selectedProject.repo && (
                  <a
                    href={selectedProject.repo}
                    target="_blank"
                    rel="noreferrer"
                  >
                    GitHub repository ↗
                  </a>
                )}

              </div>

            </div>
          </div>
        </div>
      )}

      {/* =========================
          FOOTER
      ========================= */}

      <footer>

        <a className="brand brand-name" href="#home">
          Uthpala Wickramarachchi
        </a>

        <span>Designed & built with curiosity.</span>

        <span>© 2026 Uthpala Wickramarachchi</span>

        <a href="#home">BACK TO TOP ↑</a>

      </footer>

    </div>
  );
}

export default App;
