import type { Metadata } from "next";
import Image from "next/image";
import {
  certifications,
  community,
  education,
  experience,
  profile,
  skills,
} from "@/lib/content";
import Entries from "@/components/entries";

export const metadata: Metadata = {
  title: "About & CV",
  description:
    "Experience, education, and skills of Alfonsus Jason Christian, Software Engineer.",
  alternates: { canonical: "/cv" },
};

const fromJob = (job: (typeof community)[number]) => ({
  title: job.role,
  org: job.company,
  dates: job.dates,
  detail: job.description,
});

const sections = [
  { heading: "Experience", items: experience.map(fromJob) },
  { heading: "Community", items: community.map(fromJob) },
  {
    heading: "Education",
    items: education.map((item) => ({
      title: item.school,
      org: item.qualification,
      dates: item.dates,
      detail: item.detail,
    })),
  },
  {
    heading: "Certifications",
    items: certifications.map((item) => ({
      title: item.title,
      org: item.issuer,
      dates: item.dates,
      detail: item.detail,
    })),
  },
];

const toolkit = [
  { label: "Languages", values: skills.languages },
  { label: "Frameworks", values: skills.frameworks },
  { label: "Tools & platforms", values: skills.tools },
  { label: "Communication", values: skills.spoken },
  { label: "How I work", values: skills.interpersonal },
];

export default function CV() {
  return (
    <>
      <header className="backdrop page-head">
        <div className="wrap about-head">
          <div className="about-intro">
            <h1>Hi, I’m Jason.</h1>
            <p className="lede">{profile.bio}</p>
            <div className="actions">
              <a className="button" href={profile.cv} download>
                Download my CV
              </a>
              <span>{profile.location}</span>
            </div>
          </div>
          <div className="print-sheet">
            {[0, 1, 2, 3, 4].map((print) => (
              <Image
                key={print}
                src="/images/jason-cutout.webp"
                alt={print === 0 ? profile.name : ""}
                width={1024}
                height={1365}
                sizes={print === 0 ? "320px" : "160px"}
              />
            ))}
          </div>
        </div>
      </header>
      <div className="wrap page-body split cv">
        <div className="cv-main">
          {sections.map(({ heading, items }) => (
            <section key={heading}>
              <h2>{heading}</h2>
              <Entries items={items} />
            </section>
          ))}
        </div>
        <section className="toolkit">
          <h2>My toolkit</h2>
          {toolkit.map(({ label, values }) => (
            <div key={label}>
              <h3>{label}</h3>
              <ul className="inline-list muted">
                {values.map((value) => (
                  <li key={value}>{value}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>
      </div>
    </>
  );
}
