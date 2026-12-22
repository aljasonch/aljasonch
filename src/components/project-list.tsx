"use client";
import { useState } from "react";
import { flushSync } from "react-dom";
import { projects } from "@/lib/content";
import { filterProjects } from "@/lib/projects";
import { withTransition } from "@/lib/transition";
import ProjectCard from "./project-card";

const categories = ["All", ...new Set(projects.map((item) => item.category))];

export default function ProjectList() {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const filtered = filterProjects(projects, category, query);
  function show(nextCategory: string, nextQuery = query) {
    withTransition("filter", () =>
      flushSync(() => {
        setCategory(nextCategory);
        setQuery(nextQuery);
      }),
    );
  }
  return (
    <>
      <div className="filter-bar">
        <div className="filters" role="group" aria-label="Project categories">
          {categories.map((name) => (
            <button
              key={name}
              type="button"
              aria-pressed={category === name}
              onClick={() => show(name)}
            >
              {name}
            </button>
          ))}
        </div>
        <label>
          <span className="sr-only">Search projects</span>
          <input
            type="search"
            placeholder="Search work…"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </label>
      </div>
      <p className="sr-only" role="status">
        {filtered.length} {filtered.length === 1 ? "project" : "projects"} found
      </p>
      <div className="project-grid">
        {filtered.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
      {!filtered.length && (
        <div className="empty-state">
          <h2>No matching projects.</h2>
          <p>Try another search or view all work.</p>
          <button
            type="button"
            className="button secondary"
            onClick={() => show("All", "")}
          >
            Clear filters
          </button>
        </div>
      )}
    </>
  );
}
