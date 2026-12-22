import Link from "next/link";
import { profile } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="backdrop site-footer">
      <div className="wrap">
        <div className="invitation">
          <h2>
            <span className="tight">Let’s make it</span>{" "}
            <span className="wide">useful.</span>
          </h2>
          <div>
            <p>Have a project or a conversation in mind?</p>
            <a className="email" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
          </div>
        </div>
        <div className="colophon">
          <p>
            © {new Date().getFullYear()} Jason. Built with intention. Based in
            Tangerang.
          </p>
          <nav aria-label="Elsewhere">
            <a href={profile.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <Link href="/admin">Admin</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
