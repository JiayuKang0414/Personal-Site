import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProjectBySlug, projects } from "@/data/projects";
import { getProjectStorySections } from "@/data/project-stories";

type ProjectPageProps = {
  params: {
    slug: string;
  };
};

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug
  }));
}

export function generateMetadata({ params }: ProjectPageProps): Metadata {
  const project = getProjectBySlug(params.slug);

  if (!project) {
    return {
      title: "Project Not Found"
    };
  }

  return {
    title: `${project.title} | Jiayu Kang`,
    description: project.summary
  };
}

export default function ProjectPage({ params }: ProjectPageProps) {
  const project = getProjectBySlug(params.slug);

  if (!project) {
    notFound();
  }

  const storySections = getProjectStorySections(project.slug);

  return (
    <main className="project-page-shell">
      <header className="site-header reveal">
        <Link className="brand-mark" href="/">
          Jiayu Kang
        </Link>
        <nav className="top-nav project-top-nav" aria-label="Project">
          <Link href="/">Home</Link>
          <a href="#overview">Overview</a>
          {storySections.length ? <a href="#story">Story</a> : null}
          <a href="#gallery">Gallery</a>
        </nav>
      </header>

      <section className="project-hero reveal">
        <div className="project-hero-copy">
          <p className="eyebrow">{project.label}</p>
          <h1>{project.title}</h1>
          <p className="project-hero-text">{project.summary}</p>
          <div className="project-hero-meta">
            <div>
              <span className="project-meta-label">Category</span>
              <strong>{project.category}</strong>
            </div>
            <div>
              <span className="project-meta-label">Year</span>
              <strong>{project.year}</strong>
            </div>
            <div>
              <span className="project-meta-label">Legacy Source</span>
              <strong>{project.legacyPath}</strong>
            </div>
          </div>
        </div>

        <div className="project-hero-image-wrap reveal reveal-delay-1">
          <img alt={project.title} className="project-hero-image" src={project.coverImage} />
        </div>
      </section>

      <section className="project-details-grid reveal" id="overview">
        <article className="project-detail-card">
          <p className="eyebrow">Context</p>
          <p>{project.context}</p>
        </article>
        <article className="project-detail-card">
          <p className="eyebrow">Challenge</p>
          <p>{project.challenge}</p>
        </article>
        <article className="project-detail-card">
          <p className="eyebrow">Solution</p>
          <p>{project.solution}</p>
        </article>
      </section>

      <section className="project-facts reveal">
        <div className="project-facts-card">
          <p className="eyebrow">Process</p>
          <div className="project-facts-list">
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
          </div>
        </div>

        <div className="project-facts-card">
          <p className="eyebrow">Tools</p>
          <div className="pill-list">
            {project.tools.map((tool) => (
              <span className="fact-pill" key={tool}>
                {tool}
              </span>
            ))}
          </div>
        </div>

        <div className="project-facts-card">
          <p className="eyebrow">Research Methods</p>
          <div className="pill-list">
            {project.researchMethods.map((method) => (
              <span className="fact-pill" key={method}>
                {method}
              </span>
            ))}
          </div>
        </div>
      </section>

      {storySections.length ? (
        <section className="project-story reveal" id="story">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Full Case Study</p>
              <h2>Migrated content from the earlier portfolio, expanded into a fuller project narrative.</h2>
            </div>
            <p>
              These sections preserve more of the original project material, including research
              steps, process notes, and legacy media from the previous website.
            </p>
          </div>

          <div className="project-story-list">
            {storySections.map((section, index) => (
              <article className="project-story-section" key={`${project.slug}-${section.title}`}>
                <div className="project-story-header">
                  <p className="eyebrow">Section {String(index + 1).padStart(2, "0")}</p>
                  <h3>{section.title}</h3>
                </div>

                <div className="project-story-copy">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>

                {section.media?.length ? (
                  <div className="project-story-media-grid">
                    {section.media.map((media) => (
                      <figure className="project-story-media-card" key={`${section.title}-${media.src}`}>
                        {media.type === "image" ? (
                          <img alt={media.alt ?? section.title} src={media.src} />
                        ) : null}

                        {media.type === "video" ? (
                          <video
                            className="project-story-video"
                            controls
                            playsInline
                            poster={media.poster}
                            preload="metadata"
                            src={media.src}
                          />
                        ) : null}

                        {media.type === "embed" ? (
                          <iframe
                            allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                            allowFullScreen
                            className="project-story-embed"
                            loading="lazy"
                            src={media.src}
                            title={media.title ?? section.title}
                          />
                        ) : null}

                        {media.caption ? <figcaption>{media.caption}</figcaption> : null}
                      </figure>
                    ))}
                  </div>
                ) : null}
              </article>
            ))}
          </div>
        </section>
      ) : null}

      <section className="project-gallery reveal" id="gallery">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Selected Frames</p>
            <h2>Original visuals and interface artifacts from the earlier portfolio.</h2>
          </div>
          <p>
            These images were migrated from the legacy site to preserve key project moments while giving
            the new portfolio a cleaner structure.
          </p>
        </div>

        <div className="project-gallery-grid">
          {project.gallery.map((image) => (
            <figure className="project-gallery-card" key={image.src}>
              <img alt={image.alt} src={image.src} />
              <figcaption>{image.caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="project-footer-band reveal">
        <p className="eyebrow">Next</p>
        <h2>Back to the project field.</h2>
        <Link className="primary-link" href="/#work">
          View all projects
        </Link>
      </section>
    </main>
  );
}
