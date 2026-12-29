"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  BrainCircuit,
  CheckCircle2,
  Code2,
  Database,
  Github,
  Globe2,
  Layers3,
  Linkedin,
  Mail,
  Menu,
  Phone,
  Send,
  Sparkles,
  X,
} from "lucide-react";

const email = "keerthiroshan1512@gmail.com";
const phone = "+91 9789403530";
const githubUrl = "https://github.com/Keerthiroshan00";
const linkedinUrl = "https://www.linkedin.com/in/keerthi-roshan-6595142b7/";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const navLinks = [
  { id: "home", label: "Home", href: "#home" },
  { id: "skills", label: "Skills", href: "#skills" },
  { id: "about", label: "About me", href: "#about" },
  { id: "projects", label: "Portfolio", href: "#projects" },
  { id: "contact", label: "Contact me", href: "#contact" },
];

const skills = [
  {
    name: "Python",
    group: "Programming",
    description: "Clean scripting, backend logic, automation and data pipelines.",
    icon: Code2,
  },
  {
    name: "Artificial Intelligence",
    group: "AI & ML",
    description: "Intelligent workflows, LLM integrations and applied problem-solving.",
    icon: BrainCircuit,
  },
  {
    name: "Data Science",
    group: "AI & ML",
    description: "Turning raw datasets into clear, actionable insights.",
    icon: Database,
  },
  {
    name: "Machine Learning",
    group: "AI & ML",
    description: "Model exploration, evaluation and practical prediction systems.",
    icon: Sparkles,
  },
  {
    name: "React / Next.js",
    group: "Development",
    description: "Fast, responsive interfaces with modern TypeScript tooling.",
    icon: Globe2,
  },
  {
    name: "Node.js",
    group: "Development",
    description: "Reliable APIs and event-driven services for web applications.",
    icon: Layers3,
  },
];

const projects = [
  {
    number: "01",
    name: "CertiFlow",
    category: "Certificate Automation",
    filterGroup: "Web & Automation",
    description:
      "An event certificate automation platform designed to help organizers manage participants and deliver event-specific certificates by email.",
    stack: ["React", "Node.js", "Express", "TypeScript"],
    mark: "CF",
  },
  {
    number: "02",
    name: "PAYTRACE-AI",
    category: "AI • Payments",
    filterGroup: "AI & CV",
    description:
      "An AI-focused payment project exploring intelligent payment workflows and transaction insights.",
    stack: ["Python", "AI", "API Integration"],
    mark: "PT",
  },
  {
    number: "03",
    name: "AI Gesture System",
    category: "Computer Vision • RAG",
    filterGroup: "AI & CV",
    description:
      "An interactive vision-based system that interprets hand gestures and voice commands to trigger meaningful digital actions.",
    stack: ["Python", "FastAPI", "Computer Vision", "RAG"],
    mark: "AG",
  },
];

const filterOptions = ["All", "AI & CV", "Web & Automation"];

const fade = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" as const } },
};

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeNav, setActiveNav] = useState("home");
  const [activeFilter, setActiveFilter] = useState("All");
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  useEffect(() => {
    const sections = navLinks
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => Boolean(el));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible?.target.id) {
          setActiveNav(visible.target.id);
        }
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const visibleProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((project) => project.filterGroup === activeFilter);

  function submitForm(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio enquiry from ${form.name}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    );
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
    setSent(true);
  }

  return (
    <main>
      <header className="site-header">
        <div className="section-wrap header-inner">
          <a className="brand" href="#home" aria-label="Keerthi Roshan home">
            KR.
          </a>

          <nav className="desktop-nav" aria-label="Primary">
            {navLinks.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className={activeNav === item.id ? "active" : ""}
                onClick={() => setActiveNav(item.id)}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <a className="header-cta" href="#contact">
            Hire Me
          </a>

          <button
            className="mobile-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {menuOpen && (
          <nav className="mobile-nav" aria-label="Mobile">
            {navLinks.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className={activeNav === item.id ? "active" : ""}
                onClick={() => {
                  setActiveNav(item.id);
                  setMenuOpen(false);
                }}
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              className="button button-orange"
              style={{ marginTop: 12 }}
              onClick={() => setMenuOpen(false)}
            >
              Hire Me
            </a>
          </nav>
        )}
      </header>

      <section className="hero section-wrap" id="home">
        <div className="hero-glow" aria-hidden="true" />

        <div className="hero-copy">
          <motion.div initial="hidden" animate="visible" variants={fade}>
            <p className="hero-greeting">Hi I am</p>
            <p className="hero-name">Keerthi Roshan</p>
            <h1 className="hero-title">AI &amp; Data Developer</h1>

            <div className="hero-socials">
              <a
                className="social-circle"
                href={githubUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
              >
                <Github size={18} />
              </a>
              <a
                className="social-circle"
                href={linkedinUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                <Linkedin size={18} />
              </a>
              <a
                className="social-circle"
                href={`mailto:${email}`}
                aria-label="Email"
              >
                <Mail size={18} />
              </a>
              <a
                className="social-circle"
                href="tel:+919789403530"
                aria-label="Phone"
              >
                <Phone size={18} />
              </a>
            </div>

            <div className="hero-actions">
              <a className="button button-orange" href="#contact">
                Hire Me
              </a>
              <a className="button button-outline" href="#projects">
                Explore Work
              </a>
            </div>

            <div className="hero-stats">
              <div className="stat-item">
                <strong>3+</strong>
                <span>Featured Projects</span>
              </div>
              <div className="stat-item">
                <strong>6+</strong>
                <span>Core Skills</span>
              </div>
              <div className="stat-item">
                <strong>MSc</strong>
                <span>AI &amp; Data Science</span>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
        >
          <div className="portrait-circle">
            <Image
              src={`${basePath}/keerthi.webp`}
              alt="Keerthi Roshan"
              fill
              priority
              sizes="(max-width: 760px) 85vw, 490px"
              className="portrait-circle-img"
            />
            <div className="portrait-circle-fade" />
          </div>
        </motion.div>
      </section>

      <section className="content-section section-alt" id="skills">
        <div className="section-wrap">
          <div className="section-header-center">
            <h2>Skills</h2>
            <p>
              A growing toolkit for turning complex ideas into practical, well-crafted solutions.
            </p>
          </div>
          <div className="skills-grid">
            {skills.map((skill, i) => {
              const Icon = skill.icon;
              return (
                <motion.div
                  className="skill-card"
                  key={skill.name}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fade}
                  transition={{ delay: i * 0.05 }}
                >
                  <span className="skill-icon">
                    <Icon size={34} strokeWidth={1.7} />
                  </span>
                  <h3>{skill.name}</h3>
                  <span className="skill-group">{skill.group}</span>
                  <p>{skill.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="content-section" id="about">
        <div className="section-wrap">
          <div className="section-header-center">
            <h2>About Me</h2>
            <p>AI, Data Science and Full Stack Development</p>
          </div>

          <div className="about-grid">
            <div className="about-visual">
              <div className="about-frame">
                <Image
                  src={`${basePath}/keerthi.webp`}
                  alt="Keerthi Roshan in a developer workspace"
                  fill
                  sizes="(max-width: 760px) 80vw, 380px"
                  className="about-portrait"
                />
                <div className="about-frame-overlay" />
              </div>
            </div>

            <div className="about-copy">
              <p className="about-lead">
                I&apos;m Keerthi Roshan, an MSc student focused on Artificial Intelligence and Data
                Science.
              </p>
              <p>
                I enjoy exploring how technology can solve real problems — from intelligent systems
                and computer vision to useful web applications. I believe in learning by building,
                staying curious and improving with every project.
              </p>

              <div className="about-facts">
                <div className="fact-card">
                  <span>Education</span>
                  <strong>MSc — AI &amp; Data Science</strong>
                </div>
                <div className="fact-card">
                  <span>Focus</span>
                  <strong>AI · Data · Full Stack</strong>
                </div>
                <div className="fact-card">
                  <span>Location</span>
                  <strong>Coimbatore, India</strong>
                </div>
                <div className="fact-card">
                  <span>Status</span>
                  <strong>Open to Opportunities</strong>
                </div>
              </div>

              <a className="button button-orange" href="#contact">
                Let&apos;s Talk
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="content-section section-alt" id="projects">
        <div className="section-wrap">
          <div className="section-header-center">
            <h2>Portfolio</h2>
            <p>A selection of projects where curiosity meets execution.</p>
          </div>

          <div className="filter-row" role="tablist" aria-label="Filter projects">
            {filterOptions.map((option) => (
              <button
                key={option}
                type="button"
                role="tab"
                aria-selected={activeFilter === option}
                className={`filter-pill ${activeFilter === option ? "active" : ""}`}
                onClick={() => setActiveFilter(option)}
              >
                {option}
              </button>
            ))}
          </div>

          <div className="projects-grid">
            {visibleProjects.map((project) => (
              <motion.article
                className="project-card"
                key={project.name}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={fade}
              >
                <div className="project-banner">
                  <span className="project-number">#{project.number}</span>
                  <span className="project-banner-mark">{project.mark}</span>
                </div>
                <div className="project-body">
                  <p className="project-category">{project.category}</p>
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                  <div className="tag-list">
                    {project.stack.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                  <a
                    className="project-cta"
                    href={githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`View ${project.name} on GitHub`}
                  >
                    View on GitHub <ArrowUpRight size={16} />
                  </a>
                </div>
              </motion.article>
            ))}
          </div>

          <div className="projects-footer-link">
            <a className="button button-outline" href={githubUrl} target="_blank" rel="noreferrer">
              Explore GitHub <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </section>

      <section className="content-section" id="journey">
        <div className="section-wrap">
          <div className="section-header-center">
            <h2>The Journey</h2>
            <p>Always learning, building and moving forward.</p>
          </div>

          <div className="journey-grid">
            <div className="journey-card">
              <span className="journey-badge">2026 — 2028</span>
              <h3>MSc — AI &amp; Data Science</h3>
              <p>
                Continuing my academic journey with a focus on intelligent technologies, data and
                applied problem-solving.
              </p>
            </div>
            <div className="journey-card">
              <span className="journey-badge">ONGOING</span>
              <h3>Building &amp; learning</h3>
              <p>
                Developing projects, strengthening full-stack skills and exploring practical AI
                applications.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="content-section section-alt" id="contact">
        <div className="section-wrap">
          <div className="section-header-center">
            <h2>Contact me</h2>
            <p>Have an idea, an opportunity or just want to connect? My inbox is always open.</p>
          </div>

          <div className="contact-layout">
            <div className="contact-info-list">
              <a className="contact-card" href={`mailto:${email}`}>
                <span className="contact-card-icon">
                  <Mail size={20} />
                </span>
                <span className="contact-card-body">
                  <small>Email me</small>
                  <strong>{email}</strong>
                </span>
                <ArrowUpRight size={18} color="#959595" />
              </a>

              <a className="contact-card" href="tel:+919789403530">
                <span className="contact-card-icon">
                  <Phone size={20} />
                </span>
                <span className="contact-card-body">
                  <small>Call me</small>
                  <strong>{phone}</strong>
                </span>
                <ArrowUpRight size={18} color="#959595" />
              </a>

              <a className="contact-card" href={githubUrl} target="_blank" rel="noreferrer">
                <span className="contact-card-icon">
                  <Github size={20} />
                </span>
                <span className="contact-card-body">
                  <small>GitHub</small>
                  <strong>github.com/Keerthiroshan00</strong>
                </span>
                <ArrowUpRight size={18} color="#959595" />
              </a>

              <a className="contact-card" href={linkedinUrl} target="_blank" rel="noreferrer">
                <span className="contact-card-icon">
                  <Linkedin size={20} />
                </span>
                <span className="contact-card-body">
                  <small>LinkedIn</small>
                  <strong>Keerthi Roshan</strong>
                </span>
                <ArrowUpRight size={18} color="#959595" />
              </a>
            </div>

            <form className="contact-form" onSubmit={submitForm}>
              <label>
                Your name
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="How should I call you?"
                />
              </label>

              <label>
                Your email
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com"
                />
              </label>

              <label className="full-span">
                Your message
                <textarea
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell me a little about it..."
                />
              </label>

              <div className="full-span form-actions">
                <button className="button button-orange" type="submit">
                  Send Message <Send size={16} />
                </button>
                {sent && (
                  <p className="form-note">
                    <CheckCircle2 size={16} /> Your email app should open with the message ready to
                    send.
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="section-wrap footer-inner">
          <a className="brand" href="#home">
            KR.
          </a>

          <nav className="footer-nav" aria-label="Footer">
            {navLinks.map((item) => (
              <a key={item.id} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hero-socials" style={{ marginBottom: 0 }}>
            <a
              className="social-circle"
              href={githubUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <Github size={18} />
            </a>
            <a
              className="social-circle"
              href={linkedinUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <Linkedin size={18} />
            </a>
            <a className="social-circle" href={`mailto:${email}`} aria-label="Email">
              <Mail size={18} />
            </a>
            <a className="social-circle" href="tel:+919789403530" aria-label="Phone">
              <Phone size={18} />
            </a>
          </div>

          <div className="footer-contact-row">
            <a href={`mailto:${email}`}>
              <Mail size={15} /> {email}
            </a>
            <a href="tel:+919789403530">
              <Phone size={15} /> {phone}
            </a>
          </div>

          <div className="footer-divider" />

          <p className="footer-bottom">© 2026 Keerthi Roshan — Designed &amp; built with curiosity.</p>
        </div>
      </footer>
    </main>
  );
}
