"use client";

import { useState } from "react";
import type { MouseEvent } from "react";
import type { Project } from "@/lib/portfolio";

const accents: Record<
  Project["accent"],
  {
    cover: string;
    chip: string;
    glow: string;
  }
> = {
  indigo: {
    cover: "from-indigo-600 via-violet-600 to-fuchsia-500",
    chip: "text-indigo-600 dark:text-indigo-300",
    glow: "bg-indigo-500/20",
  },
  blue: {
    cover: "from-indigo-600 via-blue-600 to-cyan-500",
    chip: "text-blue-600 dark:text-blue-300",
    glow: "bg-blue-500/20",
  },
  sky: {
    cover: "from-sky-600 via-blue-600 to-indigo-500",
    chip: "text-sky-600 dark:text-sky-300",
    glow: "bg-sky-500/20",
  },
  emerald: {
    cover: "from-emerald-600 via-teal-600 to-cyan-500",
    chip: "text-emerald-600 dark:text-emerald-300",
    glow: "bg-emerald-500/20",
  },
  amber: {
    cover: "from-amber-500 via-orange-500 to-rose-500",
    chip: "text-amber-600 dark:text-amber-300",
    glow: "bg-amber-500/20",
  },
  slate: {
    cover: "from-slate-700 via-indigo-700 to-slate-900",
    chip: "text-slate-600 dark:text-slate-300",
    glow: "bg-indigo-500/20",
  },
  rose: {
    cover: "from-fuchsia-600 via-rose-600 to-orange-500",
    chip: "text-rose-600 dark:text-rose-300",
    glow: "bg-rose-500/20",
  },
};

function ArrowIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" className={className}>
      <path
        fillRule="evenodd"
        d="M5.22 14.78a.75.75 0 0 1 0-1.06l7.22-7.22H5.75a.75.75 0 0 1 0-1.5h8.5a.75.75 0 0 1 .75.75v8.5a.75.75 0 0 1-1.5 0V6.56l-7.22 7.22a.75.75 0 0 1-1.06 0Z"
        clipRule="evenodd"
      />
    </svg>
  );
}

export default function ProjectGallery({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState("All");
  const categories = ["All", ...Array.from(new Set(projects.map((p) => p.category)))];
  const visible = filter === "All" ? projects : projects.filter((p) => p.category === filter);

  const onMove = (event: MouseEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty("--my", `${event.clientY - rect.top}px`);
  };

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects">
        {categories.map((category) => {
          const count =
            category === "All"
              ? projects.length
              : projects.filter((p) => p.category === category).length;
          const selected = filter === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setFilter(category)}
              aria-pressed={selected}
              className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2 font-mono text-xs font-medium transition ${
                selected
                  ? "border-transparent bg-gradient-to-r from-indigo-500 to-violet-500 text-white shadow-lg shadow-indigo-500/25"
                  : "border-[var(--border)] bg-[var(--panel)] text-[var(--text-muted)] hover:border-[var(--accent)] hover:text-[var(--text)]"
              }`}
            >
              {category}
              <span
                className={`rounded-md px-1.5 py-0.5 text-[10px] ${
                  selected ? "bg-white/20 text-white" : "bg-[var(--accent-soft)] text-[var(--text-subtle)]"
                }`}
              >
                {String(count).padStart(2, "0")}
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        {visible.map((project, index) => {
          const accent = accents[project.accent];
          return (
            <article
              key={project.title}
              onMouseMove={onMove}
              className="spotlight panel panel-hover group flex h-full flex-col"
              style={{ animationDelay: `${index * 60}ms` }}
            >
              {/* Cover art */}
              <div className={`relative h-44 overflow-hidden bg-gradient-to-br ${accent.cover}`}>
                <div
                  aria-hidden="true"
                  className="absolute inset-0 opacity-30"
                  style={{
                    backgroundImage:
                      "linear-gradient(rgba(255,255,255,.18) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.18) 1px, transparent 1px)",
                    backgroundSize: "22px 22px",
                  }}
                />
                <div
                  aria-hidden="true"
                  className="absolute -top-12 -right-10 h-44 w-44 rounded-full border-[18px] border-white/15 transition-transform duration-700 group-hover:scale-110"
                />
                <div
                  aria-hidden="true"
                  className="absolute -bottom-14 left-8 h-36 w-36 rounded-full bg-white/10 blur-2xl"
                />

                {/* Mock window */}
                <div className="absolute inset-x-5 top-4 rounded-xl border border-white/20 bg-black/20 p-3 backdrop-blur-sm transition-transform duration-500 group-hover:-translate-y-1">
                  <div className="flex items-center gap-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-white/60" />
                    <span className="h-1.5 w-1.5 rounded-full bg-white/40" />
                    <span className="h-1.5 w-1.5 rounded-full bg-white/25" />
                    <span className="ml-2 font-mono text-[9px] text-white/60">
                      {project.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 24)}
                    </span>
                  </div>
                  <div className="mt-3 space-y-1.5">
                    <div className="h-1.5 w-2/3 rounded-full bg-white/40" />
                    <div className="h-1.5 w-1/2 rounded-full bg-white/25" />
                    <div className="flex gap-1.5 pt-1">
                      <div className="h-6 w-16 rounded-md bg-white/20" />
                      <div className="h-6 w-10 rounded-md bg-white/10" />
                    </div>
                  </div>
                </div>

                <div className="absolute inset-x-5 bottom-4 flex items-end justify-between">
                  <span className="font-mono text-4xl font-bold tracking-tighter text-white/25 transition group-hover:text-white/40">
                    {String(projects.indexOf(project) + 1).padStart(2, "0")}
                  </span>
                  <div className="flex flex-col items-end gap-1.5">
                    {project.featured ? (
                      <span className="rounded-full border border-white/30 bg-white/20 px-2.5 py-0.5 font-mono text-[9px] font-bold tracking-widest text-white uppercase backdrop-blur">
                        Featured
                      </span>
                    ) : null}
                    <span className="rounded-full bg-black/25 px-2.5 py-0.5 font-mono text-[10px] text-white/90 backdrop-blur">
                      {project.year}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <span className={`font-mono text-[11px] font-semibold tracking-wider uppercase ${accent.chip}`}>
                  {project.category}
                </span>
                <h3 className="mt-2 font-display text-lg font-bold tracking-tight text-[var(--text)]">
                  {project.title}
                </h3>
                <p className="mt-2 text-sm leading-7 text-[var(--text-muted)]">
                  {project.description}
                </p>
                <ul className="mt-4 space-y-2">
                  {project.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-2 text-xs leading-6 text-[var(--text-subtle)]"
                    >
                      <svg
                        viewBox="0 0 20 20"
                        fill="currentColor"
                        aria-hidden="true"
                        className="mt-1 h-3.5 w-3.5 shrink-0 text-[var(--accent-2)]"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.7 5.3a1 1 0 0 1 0 1.4l-7.5 7.5a1 1 0 0 1-1.4 0l-3.5-3.5a1 1 0 1 1 1.4-1.4l2.8 2.79 6.8-6.79a1 1 0 0 1 1.4 0Z"
                          clipRule="evenodd"
                        />
                      </svg>
                      {highlight}
                    </li>
                  ))}
                </ul>
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span key={tag} className="chip">
                      {tag}
                    </span>
                  ))}
                </div>
                {project.href || project.source ? (
                  <div className="mt-auto flex items-center gap-5 border-t border-[var(--border)] pt-5 text-sm font-medium">
                    {project.href ? (
                      <a
                        href={project.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-[var(--accent-2)] transition hover:gap-2.5"
                      >
                        Live demo
                        <ArrowIcon className="h-4 w-4" />
                      </a>
                    ) : null}
                    {project.source ? (
                      <a
                        href={project.source}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-[var(--text-muted)] transition hover:gap-2.5 hover:text-[var(--text)]"
                      >
                        GitHub
                        <ArrowIcon className="h-4 w-4" />
                      </a>
                    ) : null}
                  </div>
                ) : null}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
