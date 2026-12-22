import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProjectBySlug, projects } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = getProjectBySlug((await params).slug);
  if (!project) return { title: "Project not found" };
  return {
    title: project.title,
    description: project.detail,
    alternates: { canonical: `/portfolio/${project.slug}` },
  };
}

export default async function ProjectPage({ params }: Props) {
  const project = getProjectBySlug((await params).slug);
  if (!project) notFound();
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  return (
    <>
      <header
        className={`backdrop page-head${project.image ? " case-head" : ""}`}
      >
        <div className="wrap">
          <h1>{project.title}</h1>
          <p className="lede">{project.description}</p>
          <div className="actions">
            {project.url && (
              <a
                className="button"
                href={project.url}
                target="_blank"
                rel="noreferrer"
              >
                Visit website
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            )}
            <Link className="button secondary" href="/portfolio">
              All projects
            </Link>
          </div>
          {project.image && (
            <div className="project-mount">
              <Image
                src={project.image}
                alt={`${project.title} website preview`}
                width={project.slug === "mentoring" ? 1920 : 2732}
                height={project.slug === "mentoring" ? 1080 : 1536}
                priority
                sizes="(max-width: 1400px) 92vw, 1310px"
              />
            </div>
          )}
        </div>
      </header>
      <div className="wrap page-body split">
        <dl className="case-facts">
          <div>
            <dt>Role</dt>
            <dd>{project.role}</dd>
          </div>
          <div>
            <dt>Type</dt>
            <dd>
              {project.category}, {project.year}
            </dd>
          </div>
          <div>
            <dt>Built with</dt>
            <dd>{project.tech.join(", ")}</dd>
          </div>
        </dl>
        <div className="case-story">
          <p className="lede">{project.detail}</p>
          <section aria-labelledby="highlights-heading">
            <h2 id="highlights-heading">What went into it</h2>
            <ul>
              {project.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
          <p className="case-next">
            Next project
            <Link href={`/portfolio/${next.slug}`}>{next.title}</Link>
          </p>
        </div>
      </div>
    </>
  );
}
