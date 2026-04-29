import Link from "next/link";
import { ProjectField } from "@/components/project-field";
import { projectIndexItems, projects } from "@/data/projects";

const quickLinks = [
  { href: "#work", label: "Work" },
  { href: "#featured", label: "Featured" },
  { href: "#index", label: "Index" },
  { href: "#contact", label: "Contact" }
];

const embeddedProjects = projects.slice(0, 6);

export default function HomePage() {
  return (
    <main className="page-shell">
      <header className="site-header reveal">
        <a className="brand-mark" href="#top">
          Jiayu Kang
        </a>
        <nav className="top-nav" aria-label="Primary">
          {quickLinks.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
      </header>

      <div className="grid-overlay" aria-hidden="true">
        {Array.from({ length: 4 }).map((_, index) => (
          <span key={index} />
        ))}
      </div>

      <section className="hero" id="top">
        <div className="hero-copy reveal">
          <p className="eyebrow">Jiayu Kang</p>
          <h1>Experience design, UX research, and immersive storytelling across products, places, and future interfaces.</h1>
          <p className="hero-text">
            This portfolio now brings together the main projects from my earlier website, including service
            design, accessibility, AR, speculative communication tools, campaign work, and research-led
            digital concepts.
          </p>
          <div className="hero-actions">
            <a className="primary-link" href="#work">
              View Projects
            </a>
            <a className="secondary-link" href="#contact">
              Contact
            </a>
          </div>
        </div>

        <div className="hero-rail reveal reveal-delay-1">
          <article className="hero-feature">
            <p className="eyebrow">Practice</p>
            <h2>Projects shaped by research, systems thinking, and a strong interest in how people experience environments.</h2>
            <p>
              The work spans student services, accessible mobility, immersive media, speculative social
              platforms, and cultural storytelling. Each card below opens into a dedicated case-study style
              page built from the original project material.
            </p>
          </article>
          <div className="hero-art" aria-hidden="true">
            <div className="hero-art-panel hero-art-panel-primary" />
            <div className="hero-art-panel hero-art-panel-accent" />
            <div className="hero-art-caption">
              <span>Research-Led</span>
              <span>Immersive Design</span>
            </div>
          </div>
        </div>
      </section>

      <ProjectField projects={projects} />

      <section className="section-grid reveal" id="index">
        <div className="section-side">
          <p className="eyebrow">Project Index</p>
          <h2>A broader view of the themes running through the portfolio.</h2>
        </div>
        <div className="archive-list">
          {projectIndexItems.map((item, index) => (
            <Link className="archive-row" href={`/projects/${item.slug}`} key={item.slug}>
              <span className="archive-index">{String(index + 1).padStart(2, "0")}</span>
              <p>
                <strong>{item.title}</strong>
                <span className="archive-meta">{item.meta}</span>
              </p>
            </Link>
          ))}
        </div>
      </section>

      <section className="featured-case-studies reveal" id="featured">
        <div className="section-heading featured-heading">
          <div>
            <p className="eyebrow">Featured Case Studies</p>
            <h2>A longer case-study stream woven directly into the homepage, so the site reads like a portfolio instead of a landing page.</h2>
          </div>
          <p>
            These sections turn the homepage into a reading surface: real project writing, real visuals, and
            enough structure to understand the work before deciding whether to open the full project page.
          </p>
        </div>

        <div className="featured-study-list">
          {embeddedProjects.map((project, index) => (
            <article
              className={`featured-study${index % 2 === 1 ? " featured-study-alt" : ""}`}
              id={`case-study-${project.slug}`}
              key={project.slug}
            >
              <div className="featured-study-media">
                <div className="featured-study-image-wrap">
                  <img alt={project.title} className="featured-study-image" src={project.coverImage} />
                </div>

                <div className="featured-study-gallery">
                  {project.gallery.slice(0, 2).map((image) => (
                    <figure className="featured-study-gallery-card" key={image.src}>
                      <img alt={image.alt} src={image.src} />
                      <figcaption>{image.caption}</figcaption>
                    </figure>
                  ))}
                </div>
              </div>

              <div className="featured-study-body">
                <div className="project-tile-meta">
                  <span className="tag">{project.label}</span>
                  <span>{project.meta}</span>
                </div>

                <div className="featured-study-copy">
                  <h3>{project.title}</h3>
                  <p className="featured-study-summary">{project.summary}</p>
                </div>

                <div className="featured-study-notes">
                  <div className="featured-note">
                    <span className="featured-note-label">Context</span>
                    <p>{project.context}</p>
                  </div>
                  <div className="featured-note">
                    <span className="featured-note-label">Challenge</span>
                    <p>{project.challenge}</p>
                  </div>
                  <div className="featured-note">
                    <span className="featured-note-label">Solution</span>
                    <p>{project.solution}</p>
                  </div>
                </div>

                <div className="featured-study-facts">
                  <p>
                    <strong>Timeline:</strong> {project.timeline}
                  </p>
                  {project.team ? (
                    <p>
                      <strong>Team:</strong> {project.team}
                    </p>
                  ) : null}
                  {project.role ? (
                    <p>
                      <strong>Role:</strong> {project.role}
                    </p>
                  ) : null}
                  <p>
                    <strong>Methods:</strong> {project.researchMethods.slice(0, 4).join(", ")}
                  </p>
                </div>

                <div className="featured-study-methods">
                  {project.researchMethods.slice(0, 6).map((method) => (
                    <span className="fact-pill" key={method}>
                      {method}
                    </span>
                  ))}
                </div>

                <div className="featured-study-actions">
                  <a className="secondary-link" href="#work">
                    Back to Project Field
                  </a>
                  <Link className="primary-link" href={`/projects/${project.slug}`}>
                    Read Full Project
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="contact-band reveal" id="contact">
        <div>
          <p className="eyebrow">Contact</p>
          <h2>Human-centered problem solving, storytelling, and immersive experience design.</h2>
          <p>
            If you want, the next step can be refining these migrated case studies even further with cleaner
            writing, better sequencing, and more polished image curation.
          </p>
        </div>
        <div className="contact-actions">
          <a className="primary-link" href="mailto:hello@jiayukang.com">
            hello@jiayukang.com
          </a>
          <a className="text-link" href="#top">
            Back to top
          </a>
        </div>
      </section>
    </main>
  );
}
