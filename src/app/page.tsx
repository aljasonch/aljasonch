import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { capabilities, experience, profile, projects } from "@/lib/content";
import Entries from "@/components/entries";
import ProjectCard from "@/components/project-card";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <>
      <section className="backdrop hero">
        <div className="wrap">
          <h1>
            <span className="tight">From complex</span>{" "}
            <span className="wide">to useful.</span>
          </h1>
          <div className="hero-intro">
            <p className="lede">
              Full-stack applications. Business systems. Thoughtful digital
              experiences.
            </p>
            <div className="actions">
              <Link className="button" href="/portfolio">
                Selected work
              </Link>
              <Link className="button secondary" href="/contact">
                Get in touch
              </Link>
            </div>
          </div>
          <div className="hero-caption">
            <p>
              <strong>{profile.name}</strong>
            </p>
            <p>{profile.role}</p>
            <p>Currently at PT Solusi Kode Indonesia</p>
            <p>{profile.location}</p>
          </div>
          <Image
            className="hero-portrait"
            src="/images/jason-cutout.webp"
            alt="Alfonsus Jason Christian in a dark suit and tie"
            width={1024}
            height={1365}
            priority
            sizes="(max-width: 999px) 560px, 60vw"
          />
        </div>
      </section>
      <div className="wrap">
        <div className="tools">
          <p>Built with a practical mindset.</p>
          <ul aria-label="Core technologies">
            <li>Next.js</li>
            <li>React</li>
            <li>Python</li>
            <li>PostgreSQL</li>
            <li>Odoo</li>
          </ul>
        </div>
        <section className="section" aria-labelledby="work-heading">
          <div className="section-heading">
            <h2 id="work-heading">Work that works.</h2>
            <Link href="/portfolio">View all projects</Link>
          </div>
          <div className="project-grid">
            {projects.slice(0, 3).map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </section>
        <section className="section" aria-labelledby="capabilities-heading">
          <div className="section-heading">
            <h2 id="capabilities-heading">What I work on.</h2>
          </div>
          <div className="capabilities">
            {capabilities.map((item) => (
              <div key={item.title}>
                <h3>{item.title}</h3>
                <p className="muted">{item.summary}</p>
                <ul className="inline-list facts" aria-label="Technologies">
                  {item.stack.map((tech) => (
                    <li key={tech}>{tech}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
        <section className="section split" aria-labelledby="experience-heading">
          <div className="split-intro">
            <h2 id="experience-heading">A background in building.</h2>
            <p className="muted">
              From enterprise workflows to products people use every day.
            </p>
            <Link href="/cv">The full story</Link>
          </div>
          <Entries
            items={experience.map((job) => ({
              title: job.role,
              org: job.company,
              dates: job.dates,
              detail: job.description,
            }))}
          />
        </section>
        <section className="section split about-note">
          <h2>A little about me</h2>
          <div>
            <p className="statement">
              <span>
                I like turning complicated problems into software that makes
                sense. Thoughtful interfaces on the outside. Reliable systems
                underneath.
              </span>
            </p>
            <Link href="/cv">Meet Jason</Link>
          </div>
        </section>
      </div>
    </>
  );
}
