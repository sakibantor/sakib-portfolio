
import React, { useEffect, useState } from "react";
import initFx from "./fx";
import Typing from "./Typing";
import { Nav, Skills } from "./Extras";
import Intro from "./Intro";
import { FaEnvelope, FaFacebook, FaGithub, FaInstagram, FaLinkedin, FaWhatsapp } from "react-icons/fa6";
import "./App.css";

// Facebook / Instagram link "" er vitore bosan. Khali thakle dekhabe na.
const socials = [
  { name: "GitHub", Icon: FaGithub, url: "https://github.com/sakibantor" },
  { name: "LinkedIn", Icon: FaLinkedin, url: "https://www.linkedin.com/in/md-sakib-antor9" },
  { name: "Facebook", Icon: FaFacebook, url: "https://www.facebook.com/mdsakib.antor" },
  { name: "Instagram", Icon: FaInstagram, url: "https://www.instagram.com/mdsakibantor/" },
  { name: "WhatsApp", Icon: FaWhatsapp, url: "https://wa.me/8801921065119" },
].filter((s) => s.url);

// Notun project: ekta { ... } block copy kore ei list-e paste korun.
// Chobi dite: public/images/ e rakhun, tarpor image: "/images/nam.png"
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
  // Put your CV in public/cv.pdf, then set this to "/cv.pdf"
  const cvUrl = "/cv.pdf";

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  useEffect(() => initFx(), []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="portfolio">
      <div className="progress" />
      <div className="aurora" />
      <Intro />
      <Nav />

      <main>
        {/* HERO */}
        <section className="hero2" id="home">
          <p className="availability"><span className="status-dot" />AI Automation & Web Development Intern at Betafore</p>
          <div className="stage">
            <p className="hello">Hello, I'm</p>
            <h1 className="big" aria-label="Sakib">
              {[..."SAKIB"].map((ch, i) => (
                <span key={i} aria-hidden="true" style={{ animationDelay: `${i * -2}s` }}>{ch}</span>
              ))}
            </h1>
            <img className="me" src="/images/me.webp" alt="Md. Sakib Molla Antor" />
          </div>
          <div className="hero-bottom">
            <div>
              <Typing />
              <p>Md. Sakib Molla Antor, a final-semester CSE student who builds software, explores AI Automation, and also works on SEO and Website QC.</p>
            </div>
            <div className="hero-actions">
              <a href="#projects" className="button button-primary">See my work</a>
              <a href={cvUrl} className="button button-secondary" download="Antor_CV.pdf">Download CV</a>
            </div>
          </div>
        </section>

        <div className="marquee" aria-hidden="true">
          <div>
            {[0, 1].map((k) => (
              <span key={k}>Java ✦ C ✦ React ✦ JavaScript ✦ JavaFX ✦ PostgreSQL ✦ OpenGL ✦ Git ✦ NLP ✦ HTML ✦ CSS </span>
            ))}
          </div>
        </div>

        {/* ABOUT */}
        <section className="section about-section" id="about">
          <div className="section-heading">
            <h2>Getting to know <span>me.</span></h2>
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
              <div className="education-item">
                <div>
                  <h3>Intern, AI Automation & Web Development</h3>
                  <p>Betafore</p>
                  <p>Also working on SEO and website QC</p>
                  <span>1 December 2026 to 28 February 2027</span>
                </div>
              </div>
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

        <Skills />

        {/* PROJECTS */}
        <section className="section projects-section" id="projects">
          <div className="section-heading">
            <h2>Things I've <span>worked on.</span></h2>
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

                <span className="project-category">{project.category}</span>
                {project.image && <img className="project-image" src={project.image} alt={project.name} />}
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
                    Visit Live Project
                  </a>
                )}
              </article>
            ))}
          </div>

          <div className="github-banner">
            <div>
              <h3>Explore my code and projects.</h3>
            </div>
            <a
              className="button button-primary"
              href="https://github.com/sakibantor"
              target="_blank"
              rel="noreferrer"
            >
              Visit GitHub
            </a>
          </div>
        </section>

        {/* RESEARCH */}
        <section className="section research-section" id="research">
          <div className="section-heading">
            <h2>Exploring <span>language & AI.</span></h2>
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
            <h2>Currently learning</h2>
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
              </div>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section className="section contact-section" id="contact">
          <div className="contact-card">
            <h2>
              Let's build something
              <br />
              <span>meaningful.</span>
            </h2>
            <p>
              I am currently interning at Betafore, and open to collaboration and
              learning experiences. Feel free to reach out.
            </p>

            <div className="contact-actions">
              <a className="button button-primary" href={`mailto:${email}`}>
                Send Me an Email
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
              {socials.map((s) => <a key={s.name} href={s.url} target="_blank" rel="noreferrer"><s.Icon aria-hidden="true" />{s.name}</a>)}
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
        
        <span>© {new Date().getFullYear()} Md. Sakib Molla Antor</span>
      </footer>
    </div>
  );
}

export default App;
