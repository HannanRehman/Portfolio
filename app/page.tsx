import { site, services, projects, process, skills, experience, credentials } from "./content";

const mail = `mailto:${site.email}?subject=${encodeURIComponent("Project enquiry")}`;

export default function Home() {
  return (
    <>
      <header className="nav">
        <div className="wrap nav-inner">
          <a href="#top" className="brand">
            <span className="brand-mark">HR</span>
            {site.name}
          </a>
          <nav className="nav-links" aria-label="Main">
            <a href="#services">Services</a>
            <a href="#work">Work</a>
            <a href="#process">Process</a>
            <a href="#about">About</a>
          </nav>
          <a href="#contact" className="btn btn-small">Hire me</a>
        </div>
      </header>

      <main id="top">
        <section className="hero wrap">
          <div className="hero-text">
            <p className="eyebrow">
              <span className="dot" /> Available for new projects
            </p>
            <h1>
              Websites, web apps and SaaS products, <em>built properly</em> and kept running.
            </h1>
            <p className="lede">
              I&apos;m {site.name}, a full-stack developer in {site.location}. I work with React, Next.js,
              TypeScript and Supabase, and I take projects from the first brief to a deployed, working product.
            </p>
            <div className="hero-ctas">
              <a href="#contact" className="btn">Start a project</a>
              <a href="#work" className="btn btn-ghost">See my work</a>
            </div>
          </div>
          <aside className="hero-card" aria-label="At a glance">
            <dl>
              <div>
                <dt>Shipped for</dt>
                <dd>A live applicant platform for a UK healthcare company</dd>
              </div>
              <div>
                <dt>Agency experience</dt>
                <dd>Web developer at WordOne Digital, building and maintaining client sites</dd>
              </div>
              <div>
                <dt>Education</dt>
                <dd>B.E. Software Engineering, Mehran UET</dd>
              </div>
              <div>
                <dt>Works with</dt>
                <dd>Clients worldwide, remotely, in English or Urdu</dd>
              </div>
            </dl>
          </aside>
        </section>

        <section id="services" className="section wrap">
          <div className="section-head">
            <p className="kicker">Services</p>
            <h2>What I can build for you</h2>
          </div>
          <div className="service-grid">
            {services.map((s, i) => (
              <article key={s.id} className="service">
                <span className="service-num">0{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.summary}</p>
                <ul>
                  {s.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section id="work" className="section wrap">
          <div className="section-head">
            <p className="kicker">Selected work</p>
            <h2>Projects I&apos;ve built</h2>
          </div>
          <div className="projects">
            {projects.map((p) => (
              <article key={p.name} className={`project${p.image ? " has-image" : ""}`}>
                <div className="project-body">
                  <p className="project-tag">{p.tag}</p>
                  <h3>{p.name}</h3>
                  <p className="project-summary">{p.summary}</p>
                  {p.points.length > 0 && (
                    <ul>
                      {p.points.map((pt) => (
                        <li key={pt}>{pt}</li>
                      ))}
                    </ul>
                  )}
                  <ul className="chips" aria-label="Technologies">
                    {p.stack.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                  {p.link && (
                    <a className="text-link" href={p.link.href} target="_blank" rel="noopener noreferrer">
                      {p.link.label} →
                    </a>
                  )}
                </div>
                {p.image && (
                  <figure className="project-figure">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={p.image.src} alt={p.image.alt} width={1600} height={1200} loading="lazy" />
                    {p.image.caption && <figcaption>{p.image.caption}</figcaption>}
                  </figure>
                )}
              </article>
            ))}
          </div>
        </section>

        <section id="process" className="section wrap">
          <div className="section-head">
            <p className="kicker">How I work</p>
            <h2>A simple process, with no surprises</h2>
          </div>
          <ol className="steps">
            {process.map((s, i) => (
              <li key={s.title}>
                <span className="step-num">{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="about" className="section wrap about">
          <div>
            <div className="section-head">
              <p className="kicker">About</p>
              <h2>Experience</h2>
            </div>
            <ol className="timeline">
              {experience.map((e) => (
                <li key={e.role + e.org}>
                  <div className="tl-meta">{e.when}</div>
                  <div>
                    <h3>{e.role}</h3>
                    <p className="tl-org">{e.org}</p>
                    <p>{e.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <div className="section-head">
              <p className="kicker">Toolkit</p>
              <h2>Skills</h2>
            </div>
            <div className="skills">
              {skills.map((g) => (
                <div key={g.group}>
                  <h3>{g.group}</h3>
                  <ul className="chips">
                    {g.items.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <h3 className="cred-title">Education & certifications</h3>
            <ul className="creds">
              {credentials.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </div>
        </section>

        <section id="contact" className="contact">
          <div className="wrap contact-inner">
            <div>
              <p className="kicker kicker-light">Contact</p>
              <h2>Have a project in mind?</h2>
              <p>
                Tell me what you want to build or fix. I&apos;ll reply with questions, a scope and a price. Free
                to ask, no commitment.
              </p>
            </div>
            <div className="contact-actions">
              <a className="btn btn-light" href={mail}>Email {site.email}</a>
              <a className="btn btn-outline-light" href={site.whatsapp} target="_blank" rel="noopener noreferrer">
                WhatsApp {site.phoneDisplay}
              </a>
              <div className="contact-links">
                <a href={site.github} target="_blank" rel="noopener noreferrer">GitHub</a>
                {site.upwork && (
                  <a href={site.upwork} target="_blank" rel="noopener noreferrer">Upwork</a>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer wrap">
        <span>© {new Date().getFullYear()} {site.name}</span>
        <span>{site.role} · {site.location}</span>
      </footer>
    </>
  );
}
