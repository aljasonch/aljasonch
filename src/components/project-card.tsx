import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/lib/content";

export default function ProjectCard({ project }: { project: Project }) {
  const page = `/portfolio/${project.slug}`;
  const visual = project.image ? (
    <div className="project-mount">
      <Image
        src={project.image}
        alt={`${project.title} website preview`}
        width={project.slug === "mentoring" ? 1920 : 2732}
        height={project.slug === "mentoring" ? 1080 : 1536}
        sizes="(max-width: 759px) 90vw, 60vw"
      />
    </div>
  ) : (
    <p className="project-words">{project.description}</p>
  );
  return (
    <article
      className="project"
      style={{ "--name": `project-${project.slug}` } as CSSProperties}
    >
      {/* Same destination as the title, so keep one tab stop. */}
      <Link href={page} tabIndex={-1} aria-hidden="true">
        {visual}
      </Link>
      <div className="project-copy">
        <h3>
          <Link href={page}>{project.title}</Link>
        </h3>
        {project.image && (
          <p className="project-deck">{project.description}</p>
        )}
        <p className="muted">{project.detail}</p>
        <div className="facts">
          <p>
            {project.category}, {project.year}
          </p>
          <ul className="inline-list" aria-label="Technologies">
            {project.tech.map((tech) => (
              <li key={tech}>{tech}</li>
            ))}
          </ul>
        </div>
        {project.url && (
          <a href={project.url} target="_blank" rel="noreferrer">
            Visit website
            <span className="sr-only">
              {" "}
              for {project.title} (opens in a new tab)
            </span>
          </a>
        )}
      </div>
    </article>
  );
}
