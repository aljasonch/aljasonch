import type { Metadata } from "next";
import { profile } from "@/lib/content";

export const metadata: Metadata = {
  title: "Get in touch",
  description:
    "Get in touch with Alfonsus Jason Christian by email, GitHub, LinkedIn, or Instagram.",
  alternates: { canonical: "/contact" },
};

export default function Contact() {
  return (
    <div className="backdrop">
      <div className="wrap contact">
        <header>
          <h1>
            What do you
            <br />
            have in mind?
          </h1>
          <p className="lede">
            Good things start with a conversation. A product to build, a
            workflow to improve, or just something interesting to talk about.
            I’d like to hear it.
          </p>
        </header>
        <a className="contact-email" href={`mailto:${profile.email}`}>
          {profile.email}
        </a>
        <div className="contact-details">
          <div>
            <h2>Find me elsewhere</h2>
            <ul>
              <li>
                <a href={profile.github} target="_blank" rel="noreferrer">
                  GitHub
                </a>
              </li>
              <li>
                <a href={profile.linkedin} target="_blank" rel="noreferrer">
                  LinkedIn
                </a>
              </li>
              <li>
                <a href={profile.instagram} target="_blank" rel="noreferrer">
                  Instagram
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h2>Based in</h2>
            <p>{profile.location}</p>
            <p>Western Indonesia Time, UTC+7</p>
          </div>
          <div className="topics">
            <h2>Good topics to write about</h2>
            <ul>
              <li>Full-stack web products (Next.js, React, TypeScript)</li>
              <li>Business systems, Odoo ERP, and PostgreSQL workflows</li>
              <li>Practical AI integrations and community collaborations</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
