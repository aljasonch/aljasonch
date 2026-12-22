"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { profile } from "@/lib/content";
import { withTransition } from "@/lib/transition";

const links = [
  { href: "/portfolio", label: "Work" },
  { href: "/cv", label: "About" },
  { href: "/blog", label: "Journal" },
  { href: "/contact", label: "Contact" },
];
const pages = [{ href: "/", label: "Home" }, ...links];
const actions = [
  { href: profile.cv, label: "Download CV", download: true },
  { href: `mailto:${profile.email}`, label: "Email Jason" },
  { href: profile.github, label: "GitHub" },
];

function toggleTheme() {
  const root = document.documentElement;
  const current =
    root.dataset.theme ??
    (window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light");
  const next = current === "dark" ? "light" : "dark";
  withTransition("theme", () => {
    root.dataset.theme = next;
  });
  try {
    localStorage.setItem("theme", next);
  } catch {}
}

export default function Header() {
  const path = usePathname();
  const [query, setQuery] = useState("");
  const finder = useRef<HTMLDialogElement>(null);
  const search = useRef<HTMLInputElement>(null);

  function openFinder() {
    setQuery("");
    finder.current?.showModal();
    // On touch screens this would raise the keyboard over the menu.
    if (window.matchMedia("(pointer: fine)").matches) search.current?.focus();
  }
  const closeFinder = () => finder.current?.close();

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (finder.current?.open) finder.current.close();
        else openFinder();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const matches = (label: string) =>
    label.toLowerCase().includes(query.trim().toLowerCase());
  const foundPages = pages.filter((item) => matches(item.label));
  const foundActions = actions.filter((item) => matches(item.label));
  const foundTheme = matches("Switch to dark light theme");

  return (
    <header className="backdrop">
      <div className="wrap site-header">
        <Link href="/" className="brand">
          <Image src="/aljasonch.png" alt="" width={44} height={44} priority />
          <span>
            Jason Christian<span className="sr-only">, home</span>
          </span>
        </Link>
        <nav className="main-nav" aria-label="Main navigation">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={path.startsWith(link.href) ? "page" : undefined}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="header-actions">
          <a className="header-cv" href={profile.cv} download>
            Download CV
          </a>
          {/* CSS shows whichever half applies, so the server never guesses the theme. */}
          <button
            type="button"
            className="theme-toggle"
            title="Switch theme"
            onClick={toggleTheme}
          >
            <span className="to-dark">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M20.5 14.2A8.5 8.5 0 1 1 9.8 3.5a6.8 6.8 0 0 0 10.7 10.7Z" />
              </svg>
              <span className="sr-only">Switch to dark theme</span>
            </span>
            <span className="to-light">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="12" r="4.2" />
                <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" />
              </svg>
              <span className="sr-only">Switch to light theme</span>
            </span>
          </button>
          <button
            type="button"
            className="finder-open"
            aria-haspopup="dialog"
            onClick={openFinder}
          >
            <span className="finder-open-wide">
              Search <kbd>Ctrl K</kbd>
            </span>
            <span className="finder-open-narrow">Menu</span>
          </button>
        </div>
      </div>
      <dialog
        className="finder"
        ref={finder}
        aria-labelledby="finder-title"
        onClick={(event) => {
          if (event.target === event.currentTarget) closeFinder();
        }}
      >
        <div className="finder-inner">
          <div className="finder-heading">
            <h2 id="finder-title">Where to?</h2>
            <button type="button" className="text-button" onClick={closeFinder}>
              Close
            </button>
          </div>
          <label>
            <span className="sr-only">Search pages and actions</span>
            <input
              ref={search}
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search pages and actions…"
            />
          </label>
          <div className="finder-results">
            {foundPages.map((item) => (
              <Link key={item.href} href={item.href} onClick={closeFinder}>
                {item.label}
              </Link>
            ))}
            {foundActions.map((item) => (
              <a
                key={item.href}
                href={item.href}
                download={item.download}
                onClick={closeFinder}
              >
                {item.label}
              </a>
            ))}
            {foundTheme && (
              <button
                type="button"
                onClick={() => {
                  toggleTheme();
                  closeFinder();
                }}
              >
                <span className="to-dark">Switch to dark theme</span>
                <span className="to-light">Switch to light theme</span>
              </button>
            )}
            {!foundPages.length && !foundActions.length && !foundTheme && (
              <p className="muted">No matching pages. Try “work” or “CV”.</p>
            )}
          </div>
          <p className="finder-hint">
            Tab to move, Enter to open, Esc to close
          </p>
        </div>
      </dialog>
    </header>
  );
}
