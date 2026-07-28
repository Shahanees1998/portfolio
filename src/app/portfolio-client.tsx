"use client";

import { FormEvent, useState } from "react";

const profile = {
  name: "Alex Morgan",
  email: "hello@alexmorgan.dev",
  location: "Based in London · Available worldwide",
  intro:
    "I design and build thoughtful digital products that feel simple, fast, and unmistakably human.",
};

const projects = [
  {
    number: "01",
    title: "Northstar",
    type: "Product design · Development",
    description: "A calm financial dashboard that turns complex business data into clear, actionable decisions.",
    tags: ["Next.js", "TypeScript", "Data viz"],
    className: "project-visual northstar",
  },
  {
    number: "02",
    title: "Sonder",
    type: "Brand direction · E-commerce",
    description: "A considered commerce experience for an independent furniture studio built around editorial storytelling.",
    tags: ["Shopify", "React", "Motion"],
    className: "project-visual sonder",
  },
  {
    number: "03",
    title: "Tempo",
    type: "Product strategy · Mobile",
    description: "A focused planning tool that helps creative teams protect their time and make meaningful progress.",
    tags: ["React Native", "Design system", "UX"],
    className: "project-visual tempo",
  },
];

const capabilities = [
  { title: "Product design", text: "Strategy, user flows, interface design, prototyping, and design systems that scale." },
  { title: "Web development", text: "Performant, accessible websites and applications built with modern technologies." },
  { title: "Creative direction", text: "A clear visual point of view spanning brand, typography, motion, and digital experiences." },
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

  function sendEmail(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = encodeURIComponent(`Portfolio enquiry from ${data.get("name")}`);
    const body = encodeURIComponent(`${data.get("message")}\n\nFrom: ${data.get("name")}\nEmail: ${data.get("email")}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  }

  return (
    <>
      <header className="site-header">
        <a className="logo" href="#top" aria-label={`${profile.name} home`}>AM<span>.</span></a>
        <button className="menu-button" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
          <span /><span />
        </button>
        <nav className={menuOpen ? "nav open" : "nav"}>
          <a href="#work" onClick={() => setMenuOpen(false)}>Work</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
        </nav>
        <a className="availability" href="#contact"><span /> Available for work</a>
      </header>

      <main id="top">
        <section className="hero section-shell">
          <p className="eyebrow reveal">Independent creative developer</p>
          <h1 className="hero-title reveal delay-1">Digital experiences<br />with <em>purpose.</em></h1>
          <div className="hero-bottom reveal delay-2">
            <p>{profile.intro}</p>
            <a className="circle-link" href="#work" aria-label="View my work"><Arrow diagonal /></a>
          </div>
          <div className="hero-orbit" aria-hidden="true"><div className="orbit-ring" /><div className="orbit-dot" /></div>
        </section>

        <section className="marquee" aria-label="Services">
          <div className="marquee-track">
            <span>Design</span><i>✦</i><span>Development</span><i>✦</i><span>Creative direction</span><i>✦</i>
            <span>Design</span><i>✦</i><span>Development</span><i>✦</i><span>Creative direction</span><i>✦</i>
          </div>
        </section>

        <section id="work" className="work section-shell">
          <div className="section-heading">
            <div><p className="eyebrow">Selected work</p><h2>Built to make<br />a difference.</h2></div>
            <p>A selection of products, brands, and experiences shaped from first idea to final detail.</p>
          </div>
          <div className="projects">
            {projects.map((project) => (
              <article className="project" key={project.title}>
                <div className={project.className}>
                  <span className="visual-label">{project.title}</span>
                  <div className="visual-window"><span /><span /><span /></div>
                  <a href="#contact" aria-label={`Ask about ${project.title}`}><Arrow diagonal /></a>
                </div>
                <div className="project-info">
                  <span>{project.number}</span>
                  <div><p>{project.type}</p><h3>{project.title}</h3></div>
                  <p className="project-description">{project.description}</p>
                  <div className="tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="about" className="about section-shell">
          <div className="about-grid">
            <div>
              <p className="eyebrow">A little about me</p>
              <div className="portrait" aria-label="Abstract portrait placeholder"><div className="portrait-shape" /><span>{profile.name}</span></div>
            </div>
            <div className="about-copy">
              <h2>I turn ambitious ideas into clear, engaging products.</h2>
              <p>I&apos;m {profile.name}, a multidisciplinary developer and designer who cares deeply about the details. I partner with founders and teams to move from early thinking to polished, useful experiences.</p>
              <p>My approach blends strategic thinking, expressive design, and reliable code—so the final result works as beautifully as it looks.</p>
              <a className="text-link" href="#contact">More about me <Arrow /></a>
            </div>
          </div>
          <div className="capabilities">
            {capabilities.map((item, index) => (
              <article key={item.title}><span>0{index + 1}</span><h3>{item.title}</h3><p>{item.text}</p></article>
            ))}
          </div>
        </section>

        <section id="contact" className="contact section-shell">
          <div className="contact-intro">
            <p className="eyebrow">Have a project in mind?</p>
            <h2>Let&apos;s make<br /><em>something great.</em></h2>
            <p>{profile.location}</p>
          </div>
          <form onSubmit={sendEmail}>
            <label><span>Your name</span><input name="name" type="text" placeholder="Jane Smith" required /></label>
            <label><span>Your email</span><input name="email" type="email" placeholder="jane@company.com" required /></label>
            <label><span>Tell me about your project</span><textarea name="message" rows={3} placeholder="A few details about your idea, timeline, and budget..." required /></label>
            <button type="submit">Start a conversation <Arrow diagonal /></button>
          </form>
        </section>
      </main>

      <footer>
        <div><a className="logo" href="#top">AM<span>.</span></a><a className="footer-email" href={`mailto:${profile.email}`}>{profile.email}</a></div>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} {profile.name}</p>
          <div>
            <a href="https://www.linkedin.com" target="_blank" rel="noreferrer">LinkedIn</a>
            <a href="https://github.com" target="_blank" rel="noreferrer">GitHub</a>
            <a href="#top">Back to top ↑</a>
          </div>
        </div>
      </footer>
    </>
  );
}
