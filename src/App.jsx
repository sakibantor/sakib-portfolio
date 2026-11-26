
import React, { useState } from "react";
import "./App.css";

const projects = [
  {
    number: "01",
    name: "MovieSuji",
    category: "AI-Assisted Web Development",
    description:
      "A movie and TV series discovery platform featuring movie search, detailed information, personalized recommendations and a personal watchlist.",
    tech: ["React", "JavaScript", "TMDB API", "CSS"],
    icon: "🎬",
    featured: true,
    note: "Developed with AI assistance",
  },
  {
    number: "02",
    name: "Flower Shop Management System",
    category: "Desktop Application",
    description:
      "A GUI-based flower shop management application with registration, login, flower ordering and admin functionality.",
    tech: ["JavaFX", "PostgreSQL", "JDBC"],
    icon: "🌸",
  },
  {
    number: "03",
    name: "Movie Ticket Booking System",
    category: "Desktop Application",
    description:
      "A movie ticket booking application for browsing movies, selecting seats, booking tickets and managing showtimes.",
    tech: ["Java", "OOP", "JavaFX"],
    icon: "🎟️",
  },
  {
    number: "04",
    name: "Library Management System",
    category: "Academic Project",
    description:
      "A console-based system for managing books and users, including search, check-in, check-out and premium-user features.",
    tech: ["Java", "OOP", "File Handling"],
    icon: "📚",
  },
  {
    number: "05",
    name: "QoS-Based University Network",
    category: "Networking Project",
    description:
      "Designed and tested QoS-based traffic management using access lists, class maps, policy maps and static routing.",
    tech: ["Cisco Packet Tracer", "QoS", "Networking"],
    icon: "🌐",
  },
  {
    number: "06",
    name: "3D Classroom",
    category: "Computer Graphics",
    description:
      "An interactive 3D classroom featuring camera navigation, object interaction and animations.",
    tech: ["OpenGL", "C/C++", "Computer Graphics"],
    icon: "🏫",
  },
];

const skillGroups = [
  {
    title: "Programming Languages",
    subtitle: "Current knowledge",
    skills: ["C", "Java"],
    icon: "⌘",
  },
  {
    title: "Web Development",
    subtitle: "Currently learning",
    skills: ["HTML", "CSS", "JavaScript"],
    icon: "◈",
  },
  {
    title: "Research Interests",
    subtitle: "Exploring and learning",
    skills: ["Natural Language Processing", "AI", "Document Understanding"],
    icon: "⌕",
  },
  {
    title: "Tools & Project Experience",
    subtitle: "Used in academic and personal projects",
    skills: ["Git & GitHub", "VS Code", "IntelliJ IDEA", "TMDB API", "Cisco Packet Tracer"],
    icon: "⚙",
  },
];

const interests = [
  {
    icon: "🤖",
    title: "AI-Assisted Development",
    description: "Using AI tools for coding assistance, debugging, research and project development.",
  },
  {
    icon: "🔍",
    title: "SEO",
    description: "Learning search engine optimization and improving website visibility.",
  },
  {
    icon: "✨",
    title: "GEO & AEO",
    description: "Exploring generative engine and answer engine optimization.",
  },
  {
    icon: "⚡",
    title: "AI Automation",
    description: "Exploring AI-powered workflows and automation solutions.",
  },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const email = "sakibantor9@gmail.com";

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="portfolio">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      {/* NAVBAR */}
      <header className="navbar">
        <a href="#home" className="logo" onClick={closeMenu}>
          <span className="logo-mark">S</span>
          <span>Sakib<span className="purple">.</span></span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        <nav
          id="primary-navigation"
          className={menuOpen ? "nav-links active" : "nav-links"}
        >
          {["Home", "About", "Skills", "Projects", "Research", "Interests", "Contact"].map(
            (item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={closeMenu}
              >
                {item}
              </a>
            )
          )}
          <a
            className="nav-resume"
            href="https://github.com/sakibantor"
            target="_blank"
            rel="noreferrer"
          >
            GitHub ↗
          </a>
        </nav>
      </header>

      <main>
        {/* HERO */}
        <section className="hero section" id="home">
          <div className="hero-content">
            <div className="availability">
              <span className="status-dot" />
              INTERNSHIP JOURNEY · DECEMBER 2026
            </div>

            <p className="eyebrow">HELLO, I'M</p>

            <h1>
              Md. Sakib
              <br />
              <span className="gradient-text">Molla Antor.</span>
            </h1>

            <h2>
              CSE Undergraduate <span className="separator">/</span> Software Development Learner
            </h2>

            <p className="hero-description">
              I am a Computer Science and Engineering student interested in
              software development, artificial intelligence, and modern web
              technologies. I enjoy exploring ideas, building projects with
              AI assistance, and continuously learning new skills.
            </p>

            <div className="hero-actions">
              <a href="#projects" className="button button-primary">
                Explore My Work <span>↗</span>
              </a>
              <a href="#contact" className="button button-secondary">
                Contact Me
              </a>
            </div>

            <div className="social-links">
              <a href="https://github.com/sakibantor" target="_blank" rel="noreferrer">
                GitHub ↗
              </a>
              <a
                href="https://www.linkedin.com/in/md-sakib-antor9"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn ↗
              </a>
              <a href={`mailto:${email}`}>Email ↗</a>
            </div>
          </div>

          <div className="hero-visual">
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="profile-card">
              <div className="profile-top">
                <span>PROFILE / 001</span>
                <span className="profile-dot">●</span>
              </div>
              <div className="profile-avatar">
  <img src="/images/photo-000.png" alt="Md. Sakib Molla Antor" />
</div>
              <h3>Sakib Antor</h3>
              <p>CSE Undergraduate</p>
              <div className="profile-divider" />
              <div className="profile-detail">
                <span>LOCATION</span>
                <strong>Dhaka, Bangladesh</strong>
              </div>
              <div className="profile-detail">
                <span>EDUCATION</span>
                <strong>Southeast University</strong>
              </div>
              <div className="profile-detail">
                <span>FOCUS</span>
                <strong>Software Development & NLP</strong>
              </div>
              <div className="profile-tags">
                <span>AI</span>
                <span>Software</span>
                <span>Technology</span>
              </div>
            </div>
            <div className="floating-tag tag-top">✦ AI Enthusiast</div>
            <div className="floating-tag tag-bottom">⌘ CSE Student</div>
          </div>

          <a href="#about" className="scroll-indicator">
            SCROLL TO EXPLORE <span>↓</span>
          </a>
        </section>

        {/* ABOUT */}
        <section className="section about-section" id="about">
          <div className="section-heading">
            <span className="section-label">01 / ABOUT ME</span>
            <h2>Getting to know <span className="gradient-text">me.</span></h2>
          </div>

          <div className="about-grid">
            <div className="about-main">
              <p className="about-lead">
                A curious learner with a passion for technology and
                problem-solving.
              </p>
              <p>
                I am currently pursuing a Bachelor of Science in Computer
                Science and Engineering at Southeast University. My academic
                journey has introduced me to programming, object-oriented
                concepts, databases, networking and computer graphics.
              </p>
              <p>
                I have worked on several academic software projects and
                explored web development through MovieSuji, a movie and TV
                series discovery platform developed with AI assistance.
              </p>
              <p>
                I am currently interested in AI-assisted software development,
                business websites, SEO, GEO and automation. My goal is to
                strengthen my practical skills and gain real-world experience.
              </p>
            </div>

            <div className="education-card">
              <span className="card-kicker">EDUCATION</span>
              <div className="education-item">
                <span className="education-icon">🎓</span>
                <div>
                  <h3>B.Sc. in Computer Science & Engineering</h3>
                  <p>Southeast University</p>
                  <span>2023 – Present · CGPA: In Progress</span>
                </div>
              </div>
              <div className="education-line" />
              <div className="education-item">
                <span className="education-icon">📘</span>
                <div>
                  <h3>Higher Secondary Certificate</h3>
                  <p>Govt. Yesin College</p>
                  <span>2020 · GPA: 4.58 / 5.00</span>
                </div>
              </div>
              <div className="education-line" />
              <div className="education-item">
                <span className="education-icon">📖</span>
                <div>
                  <h3>Secondary School Certificate</h3>
                  <p>Madhukhali Pilot High School</p>
                  <span>2018 · GPA: 4.33 / 5.00</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section className="section" id="skills">
          <div className="section-heading">
            <span className="section-label">02 / TECHNICAL SKILLS</span>
            <h2>My technical <span className="gradient-text">background.</span></h2>
            <p className="section-description">
              Technologies and tools I have studied or explored through
              academic work and personal learning.
            </p>
          </div>

          <div className="skills-grid">
            {skillGroups.map((group) => (
              <div className="skill-card" key={group.title}>
                <div className="skill-card-top">
                  <span className="skill-icon">{group.icon}</span>
                  <span className="skill-number">SKILL SET</span>
                </div>
                <h3>{group.title}</h3>
                <p className="skill-subtitle">{group.subtitle}</p>
                <div className="skill-tags">
                  {group.skills.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="skills-note">
            <span>ⓘ</span>
            These represent my academic knowledge and basic exposure.
            I am continuously working to improve my practical skills.
          </div>
        </section>

        {/* PROJECTS */}
        <section className="section projects-section" id="projects">
          <div className="section-heading">
            <span className="section-label">03 / SELECTED PROJECTS</span>
            <h2>Things I've <span className="gradient-text">worked on.</span></h2>
            <p className="section-description">
              A collection of academic projects and personal development work.
            </p>
          </div>

          <div className="projects-grid">
            {projects.map((project) => (
              <article
                className={`project-card ${project.featured ? "featured-project" : ""}`}
                key={project.number}
              >
                <div className="project-top">
                  <span className="project-number">{project.number}</span>
                  <span className="project-icon">{project.icon}</span>
                </div>

                <span className="project-category">{project.category}</span>
                <h3>{project.name}</h3>
                <p>{project.description}</p>

                {project.note && (
                  <span className="project-note">{project.note}</span>
                )}

                <div className="project-tech">
                  {project.tech.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
                {project.name === "MovieSuji" && (
                  <a className="project-link" href="https://movie-suji.vercel.app/" target="_blank" rel="noreferrer">
                    Visit Live Project ↗
                  </a>
                )}
              </article>
            ))}
          </div>

          <div className="github-banner">
            <div>
              <span className="section-label">MORE ON GITHUB</span>
              <h3>Explore my code and projects.</h3>
            </div>
            <a
              className="button button-primary"
              href="https://github.com/sakibantor"
              target="_blank"
              rel="noreferrer"
            >
              Visit GitHub ↗
            </a>
          </div>
        </section>

        {/* RESEARCH */}
        <section className="section research-section" id="research">
          <div className="section-heading">
            <span className="section-label">04 / RESEARCH INTEREST</span>
            <h2>Exploring <span className="gradient-text">language & AI.</span></h2>
            <p className="section-description">
              I have been exploring Natural Language Processing (NLP) and AI-driven language technologies as part of my academic learning and research interests.
            </p>
          </div>
          <div className="research-card">
            <span className="research-icon">⌘</span>
            <div>
              <h3>Natural Language Processing (NLP)</h3>
              <p>Interested in how computers process, understand and work with human language, including Bengali language technology and document understanding.</p>
              <div className="project-tech"><span>NLP</span><span>Bengali Language Technology</span><span>AI Research</span></div>
            </div>
          </div>
        </section>

        {/* INTERESTS */}
        <section className="section" id="interests">
          <div className="section-heading">
            <span className="section-label">05 / AREAS OF INTEREST</span>
            <h2>What I'm <span className="gradient-text">exploring.</span></h2>
            <p className="section-description">
              Areas I am interested in learning and developing professionally.
            </p>
          </div>

          <div className="interests-grid">
            {interests.map((item) => (
              <div className="interest-card" key={item.title}>
                <span className="interest-icon">{item.icon}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <span className="learning-label">
                  <span /> CURRENT LEARNING INTEREST
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section className="section contact-section" id="contact">
          <div className="contact-card">
            <span className="section-label">06 / GET IN TOUCH</span>
            <h2>
              Let's build something
              <br />
              <span className="gradient-text">meaningful.</span>
            </h2>
            <p>
              I am open to internship opportunities, collaboration and
              learning experiences. Feel free to reach out.
            </p>

            <div className="contact-actions">
              <a className="button button-primary" href={`mailto:${email}`}>
                Send Me an Email ↗
              </a>
              <button className="button button-secondary" onClick={copyEmail}>
                {copied ? "Email Copied ✓" : "Copy Email ⧉"}
              </button>
            </div>

            <div className="contact-details">
              <a href={`mailto:${email}`}>✉ {email}</a>
              <a href="tel:+8801921065119">☎ +880 1921-065119</a>
              <span>⌖ Dhaka, Bangladesh</span>
            </div>

            <div className="contact-socials">
              <a href="https://github.com/sakibantor" target="_blank" rel="noreferrer">
                GitHub ↗
              </a>
              <a
                href="https://www.linkedin.com/in/md-sakib-antor9"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn ↗
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="footer">
        <a href="#home" className="logo">
          <span className="logo-mark">S</span>
          <span>Sakib<span className="purple">.</span></span>
        </a>
        <p>Designed & developed with curiosity and AI assistance.</p>
        <span>© {new Date().getFullYear()} Md. Sakib Molla Antor</span>
      </footer>
    </div>
  );
}

export default App;
