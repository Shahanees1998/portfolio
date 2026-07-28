"use client";

import Image from "next/image";
import { FormEvent, useEffect, useState } from "react";
import { FaEnvelope, FaGithub, FaLinkedin, FaPhone } from "react-icons/fa6";
import {
  HiOutlineAcademicCap,
  HiOutlineCodeBracket,
  HiOutlineGlobeAlt,
  HiOutlineLightBulb,
  HiOutlineSparkles,
  HiOutlineUserGroup,
} from "react-icons/hi2";
import type { IconType } from "react-icons";
import TechnicalSkills from "./technical-skills";

const profile = {
  name: "Anees Ur Rehman",
  email: "shahanees1998@gmail.com",
  phone: "+92 303 9230696",
  location: "Islamabad, Pakistan · Available worldwide",
  linkedin: "https://www.linkedin.com/in/anees-ur-rehman-6aa56a16a/",
  github: "https://github.com/Shahanees1998",
  intro:
    "With 5 years of experience in software development, I specialize in building scalable SaaS platforms, web and mobile applications, and cloud-native systems that blend performance with great user experiences.",
};

const aboutValues: { title: string; text: string; Icon: IconType }[] = [
  {
    title: "Clean Code",
    text: "Writing maintainable, scalable code with best practices.",
    Icon: HiOutlineCodeBracket,
  },
  {
    title: "Problem Solver",
    text: "Turning complex challenges into elegant solutions.",
    Icon: HiOutlineLightBulb,
  },
  {
    title: "Team Player",
    text: "Collaborating effectively in cross-functional teams.",
    Icon: HiOutlineUserGroup,
  },
  {
    title: "Continuous Learner",
    text: "Always exploring new technologies and methodologies.",
    Icon: HiOutlineAcademicCap,
  },
];

const projects = [
  {
    number: "01",
    title: "OdooPilot",
    type: "AI SaaS · Web & mobile",
    description:
      "An AI-powered assistant for Odoo developers with chat, task management, GitHub integration, WebSockets, authentication, and real-time collaboration.",
    tags: ["Next.js", "React Native", "FastAPI", "AI"],
    image: "/images/odoo.png",
    href: "https://www.odoopilot.ai/",
  },
  {
    number: "02",
    title: "Couriler",
    type: "Logistics · Web platform",
    description:
      "A courier logistics platform with package workflows, bidding, and an escrow system for secure transactions between shippers and carriers.",
    tags: ["Next.js", "Prisma", "MongoDB"],
    image: "/images/couriler.png",
    href: "https://couriler.com/en/package",
  },
  {
    number: "03",
    title: "Just Grow",
    type: "E-learning · Web platform",
    description:
      "An e-learning platform for courses and learning experiences, built with a scalable web stack and structured content delivery.",
    tags: ["React.js", "Node.js", "PostgreSQL"],
    image: "/images/growlaw.png",
    href: "https://www.justgrowlah.com/en",
  },
];

function ExternalLinkIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" className="external-icon">
      <path d="M7 4h9v9M16 4 8 12M11 4H4v12h12V9" fill="none" />
    </svg>
  );
}

const educationItems: {
  title: string;
  primary: string;
  detail: string;
  meta?: string;
  Icon: IconType;
}[] = [
  {
    title: "Education",
    primary: "BS Computer Science",
    detail: "University of Engineering & Technology (UET), Pakistan",
    meta: "2017 — 2021",
    Icon: HiOutlineAcademicCap,
  },
  {
    title: "Languages",
    primary: "English & Urdu",
    detail: "Fluent in English, native Urdu speaker",
    Icon: HiOutlineGlobeAlt,
  },
  {
    title: "Interests",
    primary: "AI & system design",
    detail: "Open source, cloud architecture, and scalable product engineering",
    Icon: HiOutlineLightBulb,
  },
  {
    title: "AI tools",
    primary: "Modern dev workflow",
    detail: "Cursor, Claude, ChatGPT, and GitHub Copilot for faster delivery",
    Icon: HiOutlineSparkles,
  },
];

const experience = [
  {
    company: "Byte Legions",
    location: "Islamabad, Pakistan",
    role: "Full Stack Software Engineer",
    period: "Dec 2025 — Jun 2026",
    points: [
      "Developed scalable web and mobile products using React, Next.js, React Native, Node.js, NestJS, and FastAPI.",
      "Built offline-capable mobile apps, secure REST APIs, real-time features, and authentication systems.",
      "Designed efficient MongoDB and Prisma schemas, containerized services, and managed GitHub Actions and AWS deployments.",
    ],
  },
  {
    company: "VQode Solutions, Inc.",
    location: "Islamabad, Pakistan",
    role: "Senior Software Engineer",
    period: "May 2022 — Dec 2025",
    points: [
      "Designed scalable Node.js, NestJS, and FastAPI services and optimized MongoDB through indexing and schema design.",
      "Implemented JWT, OAuth2, RBAC, and 2FA across SaaS products, with Docker-based CI/CD on AWS infrastructure.",
      "Delivered high-performance Next.js and Vue applications and integrated Sentry and OpenTelemetry monitoring.",
    ],
  },
  {
    company: "Devhood, Inc. (Startup)",
    location: "Islamabad, Pakistan",
    role: "Junior Software Developer",
    period: "May 2021 — May 2022",
    points: [
      "Built responsive React, Next.js, and Vue applications with Node.js and Express REST APIs.",
      "Integrated Firebase Authentication, secure sessions, React Native offline support, and automated GitHub Actions deployments.",
    ],
  },
];

const projectArchive = [
  { name: "IACS", href: "https://quote.ahucontrol.com/", type: "HVAC project management SaaS", tech: "Next.js · Node.js · MongoDB · PostgreSQL" },
  { name: "Docops", href: "https://ila1359-1860.dockops.app/", type: "Administrative operations portal", tech: "Vue 3 · NestJS · PostgreSQL · TypeORM" },
  { name: "AI Shop Solutions", href: "https://app.aishopsolutions.com/", type: "Automotive and retail operations", tech: "Vue 3 · TypeScript · Express · Prisma" },
  { name: "Strategaeze", href: "https://strategeaze.vercel.app/", type: "SaaS job management platform", tech: "Next.js · Node.js · MongoDB" },
  { name: "Sellify", href: "https://github.com/devhood-io/sellify-seller", type: "Multi-vendor commerce platform", tech: "React Native · Next.js · Node.js" },
  { name: "Passtatic", href: "https://passtatic.io/", type: "Digital card system", tech: "Next.js · Payload CMS" },
  { name: "Fameworx", href: "https://fameworx.vercel.app/", type: "Talent management platform", tech: "Next.js · Prisma · PostgreSQL" },
];

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" className={diagonal ? "arrow diagonal" : "arrow"}>
      <path d="M3.5 10h13M11.5 5l5 5-5 5" />
    </svg>
  );
}

export default function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [formStatus, setFormStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [formError, setFormError] = useState("");
  const [toast, setToast] = useState<{ type: "success" | "error"; message: string } | null>(null);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 4500);
    return () => window.clearTimeout(timer);
  }, [toast]);

  async function sendEmail(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    setFormStatus("sending");
    setFormError("");
    setToast(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          message: data.get("message"),
        }),
      });

      const result = (await response.json().catch(() => ({}))) as { error?: string };

      if (!response.ok) {
        throw new Error(result.error || "Failed to send message.");
      }

      form.reset();
      setFormStatus("success");
      setToast({
        type: "success",
        message: "Message sent successfully. I'll get back to you soon.",
      });
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Failed to send message.";
      setFormStatus("error");
      setFormError(message);
      setToast({
        type: "error",
        message,
      });
    }
  }

  return (
    <>
      {toast ? (
        <div className={`toast toast-${toast.type}`} role="status" aria-live="polite">
          <span className="toast-dot" aria-hidden="true" />
          <p>{toast.message}</p>
          <button type="button" className="toast-close" onClick={() => setToast(null)} aria-label="Dismiss notification">
            ×
          </button>
        </div>
      ) : null}

      <header className="site-header">
        <a className="logo" href="#top" aria-label={`${profile.name} home`}>AR<span>.</span></a>
        <button className="menu-button" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
          <span /><span />
        </button>
        <nav className={menuOpen ? "nav open" : "nav"}>
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
          <a href="#skills" onClick={() => setMenuOpen(false)}>Skills</a>
          <a href="#work" onClick={() => setMenuOpen(false)}>Work</a>
          <a href="#experience" onClick={() => setMenuOpen(false)}>Experience</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
        </nav>
        <a className="availability" href="#contact"><span /> Available for work</a>
      </header>

      <main>
        <section className="hero-wrap" id="top">
          <div className="hero-bg" aria-hidden="true">
            <span className="hero-blob hero-blob-1" />
            <span className="hero-blob hero-blob-2" />
            <span className="hero-blob hero-blob-3" />
            <span className="hero-blob hero-blob-4" />
            <span className="hero-blob hero-blob-5" />
            <span className="hero-blob hero-blob-6" />
            <span className="hero-blob hero-blob-7" />
            <span className="hero-blob hero-blob-8" />
            <span className="hero-blob hero-blob-9" />
          </div>
          <div className="hero section-shell">
            <div className="hero-grid">
              <div className="hero-content">
                <h1 className="hero-title reveal">
                  Hey! I am <span className="text-accent">{profile.name}</span>
                </h1>
                <p className="hero-role reveal delay-1">Full Stack Software Engineer</p>
                <p className="hero-lead reveal delay-1">{profile.intro}</p>
                <div className="hero-actions reveal delay-2">
                  <a className="hero-btn hero-btn-primary" href="#work">
                    View My Work
                  </a>
                  <a className="hero-btn hero-btn-secondary" href="#contact">
                    Get In Touch
                  </a>
                </div>
              </div>
              <div className="hero-visual reveal delay-1">
                <div className="hero-portrait-wrap">
                  <div className="hero-portrait-glow" aria-hidden="true" />
                  <div className="hero-portrait">
                    <Image
                      src="/images/anees-profile.png"
                      alt={`${profile.name} — Full Stack Software Engineer`}
                      fill
                      priority
                      sizes="(max-width: 800px) 260px, 300px"
                      className="hero-portrait-image"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="about-panel">
          <div className="about-panel-inner section-shell">
            <header className="section-title-center">
              <h2>
                About <span>Me</span>
              </h2>
              <p>Passionate about creating digital experiences that make a difference.</p>
            </header>
            <div className="about-panel-grid">
              <div className="about-bio">
                <p>
                  I&apos;m a <span className="text-accent">Full Stack Software Engineer</span> with
                  experience across SaaS, mobile, and cloud-native products—from early architecture
                  to production deployment.
                </p>
                <p>
                  I enjoy building secure APIs, polished interfaces, and reliable infrastructure with
                  React, Next.js, Node.js, NestJS, Python, React Native, AWS, and Docker.
                </p>
                <p>
                  Based in Islamabad, Pakistan and open to remote opportunities worldwide.
                </p>
                <a className="about-email" href={`mailto:${profile.email}`}>
                  {profile.email}
                </a>
              </div>
              <div className="about-values">
                {aboutValues.map((item) => (
                  <article key={item.title}>
                    <item.Icon className="about-value-icon" aria-hidden />
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </article>
                ))}
              </div>
            </div>
            <div className="about-social">
              <a href={profile.github} target="_blank" rel="noreferrer">
                <FaGithub aria-hidden /> GitHub
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                <FaLinkedin aria-hidden /> LinkedIn
              </a>
              <a href={`mailto:${profile.email}`}>
                <FaEnvelope aria-hidden /> Email
              </a>
            </div>
          </div>
        </section>

        <TechnicalSkills />

        <section id="work" className="featured-work">
          <div className="featured-work-inner section-shell">
            <header className="section-title-center">
              <h2>
                Featured <span>Projects</span>
              </h2>
              <p>
                Here are some of my recent projects that showcase my skills and expertise in web
                development.
              </p>
            </header>
            <div className="featured-grid">
              {projects.map((project) => (
                <article className="project-card" key={project.title}>
                  <div className="project-card-media">
                    <Image
                      src={project.image}
                      alt={`${project.title} project screenshot`}
                      fill
                      sizes="(max-width: 800px) 100vw, 33vw"
                      className="project-card-image"
                    />
                  </div>
                  <div className="project-card-body">
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                    <div className="project-tags">
                      {project.tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>
                    <a
                      className="project-live"
                      href={project.href}
                      target={project.href.startsWith("http") ? "_blank" : undefined}
                      rel="noreferrer"
                    >
                      View Live <ExternalLinkIcon />
                    </a>
                  </div>
                </article>
              ))}
            </div>

            <div id="more-projects" className="more-projects">
              <h3>More projects</h3>
              <div className="more-projects-list">
                {projectArchive.map((project) => (
                  <a key={project.name} href={project.href} target="_blank" rel="noreferrer">
                    <strong>{project.name}</strong>
                    <span>{project.type}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="experience" className="experience-panel">
          <div className="experience-panel-inner section-shell">
            <header className="section-title-center">
              <h2>
                Professional <span>Experience</span>
              </h2>
              <p>
                Five years building secure, reliable products across startups and software teams—from
                frontend experience to cloud infrastructure.
              </p>
            </header>
            <div className="experience-grid">
              {experience.map((job, index) => (
                <article className="experience-card" key={job.company}>
                  <div className={`experience-card-top exp-top-${index + 1}`}>
                    <span>{job.period}</span>
                  </div>
                  <div className="experience-card-body">
                    <h3>{job.company}</h3>
                    <p className="experience-role">{job.role}</p>
                    <p className="experience-location">{job.location}</p>
                    <ul>
                      {job.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="education-panel">
          <div className="education-panel-inner section-shell">
            <header className="section-title-center">
              <h2>
                Education <span>&amp; more</span>
              </h2>
              <p>Background, languages, and what keeps me learning and growing as an engineer.</p>
            </header>
            <div className="education-grid">
              {educationItems.map((item) => (
                <article key={item.title}>
                  <item.Icon className="education-card-icon" aria-hidden />
                  <p className="education-card-label">{item.title}</p>
                  <h3>{item.primary}</h3>
                  <p>{item.detail}</p>
                  {item.meta ? <span>{item.meta}</span> : null}
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="contact-panel">
          <div className="contact-panel-inner section-shell">
            <header className="section-title-center">
              <h2>
                Get In <span>Touch</span>
              </h2>
              <p>Have a project in mind? Let&apos;s talk about how we can work together.</p>
            </header>

            <div className="contact-shell">
              <div className="contact-aside">
                <p className="contact-aside-label">Contact details</p>
                <h3>Let&apos;s build something great together.</h3>
                <p className="contact-aside-copy">
                  Prefer email or a quick call? Reach out anytime—I usually respond within a day.
                </p>

                <div className="contact-rows">
                  <a className="contact-row" href={`mailto:${profile.email}`}>
                    <span className="contact-row-icon"><FaEnvelope aria-hidden /></span>
                    <span>
                      <small>Email</small>
                      <strong>{profile.email}</strong>
                    </span>
                  </a>
                  <a className="contact-row" href={`tel:${profile.phone.replace(/\s/g, "")}`}>
                    <span className="contact-row-icon"><FaPhone aria-hidden /></span>
                    <span>
                      <small>Phone</small>
                      <strong>{profile.phone}</strong>
                    </span>
                  </a>
                  <div className="contact-row">
                    <span className="contact-row-icon"><HiOutlineGlobeAlt aria-hidden /></span>
                    <span>
                      <small>Location</small>
                      <strong>{profile.location}</strong>
                    </span>
                  </div>
                </div>

                <div className="contact-aside-social">
                  <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">
                    <FaGithub aria-hidden />
                  </a>
                  <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                    <FaLinkedin aria-hidden />
                  </a>
                </div>
              </div>

              <form className="contact-form" onSubmit={sendEmail}>
                <div className="contact-form-row">
                  <label>
                    <span>Your name</span>
                    <input name="name" type="text" placeholder="Jane Smith" required disabled={formStatus === "sending"} />
                  </label>
                  <label>
                    <span>Your email</span>
                    <input name="email" type="email" placeholder="jane@company.com" required disabled={formStatus === "sending"} />
                  </label>
                </div>
                <label>
                  <span>Tell me about your project</span>
                  <textarea
                    name="message"
                    rows={5}
                    placeholder="A few details about your idea, timeline, and budget..."
                    required
                    disabled={formStatus === "sending"}
                  />
                </label>
                <button type="submit" disabled={formStatus === "sending"}>
                  {formStatus === "sending" ? "Sending..." : "Send message"}{" "}
                  <Arrow diagonal />
                </button>
                {formStatus === "success" ? (
                  <p className="form-feedback success">Message sent. I&apos;ll get back to you soon.</p>
                ) : null}
                {formStatus === "error" ? (
                  <p className="form-feedback error">{formError}</p>
                ) : null}
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="footer-bottom">
          <a className="logo" href="#top">AR<span>.</span></a>
          <p>© {new Date().getFullYear()} {profile.name}</p>
          <div>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
            <a href="#top">Back to top ↑</a>
          </div>
        </div>
      </footer>
    </>
  );
}
