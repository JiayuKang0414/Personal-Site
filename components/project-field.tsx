import Link from "next/link";
import type { Project } from "@/data/projects";

type ProjectFieldProps = {
  projects: Project[];
};

export function ProjectField({ projects }: ProjectFieldProps) {
  return (
    <section className="section-stack reveal" id="work">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Selected Projects</p>
          <h2>A project field that leads into dedicated case-study pages while keeping the homepage editorial and browseable.</h2>
        </div>
        <p>
          Each card opens a focused project page. The homepage still carries embedded case-study material
          below, but the cards themselves now behave like clean portfolio entry points again.
        </p>
      </div>

      <div className="project-mosaic">
        {projects.map((project, index) => (
          <Link
            className={`project-tile project-size-${project.size} project-tone-${project.tone} project-slot-${
              index + 1
            } reveal`}
            href={`/projects/${project.slug}`}
            key={project.slug}
          >
            <div className="project-tile-media" aria-hidden="true">
              <div
                className="project-tile-shape"
                style={{ ["--project-image" as string]: `url("${project.coverImage}")` }}
              />
            </div>
            <div className="project-tile-body">
              <div className="project-tile-meta">
                <span className="tag">{project.label}</span>
                <span>{project.meta}</span>
              </div>
              <h3>{project.title}</h3>
              <p>{project.summary}</p>
              <span className="project-tile-link">Open project page</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
