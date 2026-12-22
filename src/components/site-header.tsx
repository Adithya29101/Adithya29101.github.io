"use client";

import { useEffect, useState } from "react";
import ThemeToggle from "@/components/theme-toggle";

type NavItem = { label: string; href: string };

export default function SiteHeader({
  name,
  initials,
  items,
  resumeUrl,
}: {
  name: string;
  initials: string;
  items: NavItem[];
  resumeUrl: string;
}) {
  const [active, setActive] = useState<string>("");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = items
      .map((item) => document.querySelector(item.href))
      .filter((node): node is Element => Boolean(node));

    if (!sections.length || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActive(`#${visible.target.id}`);
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: [0, 0.25, 0.5, 1] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [items]);

  return (
    <header className="sticky top-0 z-50 pt-4">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div
          className={`flex h-14 items-center justify-between rounded-2xl border px-3.5 backdrop-blur-xl transition-all duration-300 sm:px-4 ${
            scrolled
              ? "border-[var(--border-strong)] bg-[var(--panel)] shadow-lg shadow-[var(--shadow)]"
              : "border-[var(--border)] bg-[var(--panel)]/60"
          }`}
        >
          <a href="#top" className="group inline-flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 via-violet-500 to-cyan-400 text-xs font-bold tracking-wider text-white shadow-md shadow-indigo-500/25 transition group-hover:scale-105">
              {initials}
            </span>
            <span className="font-name text-sm font-bold tracking-tight text-[var(--text)]">
              {name}
            </span>
          </a>

          <nav className="hidden items-center gap-0.5 md:flex" aria-label="Primary">
            {items.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`relative rounded-lg px-3.5 py-2 text-[13px] font-medium transition ${
                  active === item.href
                    ? "text-[var(--accent-2)]"
                    : "text-[var(--text-muted)] hover:text-[var(--text)]"
                }`}
              >
                {item.label}
                {active === item.href ? (
                  <span className="absolute inset-x-3 -bottom-0.5 h-px bg-gradient-to-r from-indigo-400 to-cyan-400" />
                ) : null}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={resumeUrl}
              target={resumeUrl.startsWith("http") ? "_blank" : undefined}
              rel={resumeUrl.startsWith("http") ? "noopener noreferrer" : undefined}
              className="hidden items-center gap-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--accent-soft)] px-3.5 py-2 font-mono text-xs font-semibold text-[var(--text)] transition hover:border-[var(--accent)] hover:text-[var(--accent)] sm:inline-flex"
            >
              <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" className="h-3.5 w-3.5">
                <path d="M10.75 2.75a.75.75 0 0 0-1.5 0v8.19L6.22 7.91a.75.75 0 0 0-1.06 1.06l4.25 4.25a.75.75 0 0 0 1.06 0l4.25-4.25a.75.75 0 1 0-1.06-1.06l-2.91 2.94V2.75ZM4 14a.75.75 0 0 0-.75.75v.5A2.75 2.75 0 0 0 6 18h8a2.75 2.75 0 0 0 2.75-2.75v-.5a.75.75 0 0 0-1.5 0v.5c0 .69-.56 1.25-1.25 1.25H6c-.69 0-1.25-.56-1.25-1.25v-.5A.75.75 0 0 0 4 14Z" />
              </svg>
              Resume
            </a>
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-label="Toggle navigation menu"
              aria-expanded={open}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--panel-solid)] text-[var(--text-muted)] transition hover:text-[var(--accent)] md:hidden"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                aria-hidden="true"
                className="h-5 w-5"
              >
                {open ? (
                  <path strokeLinecap="round" d="M6 6l12 12M18 6 6 18" />
                ) : (
                  <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {open ? (
          <nav
            aria-label="Mobile"
            className="animate-fade-in-up mt-2 rounded-2xl border border-[var(--border)] bg-[var(--panel-solid)] p-2 shadow-xl shadow-[var(--shadow)] md:hidden"
          >
            {items.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`block rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
                  active === item.href
                    ? "bg-[var(--accent-soft)] text-[var(--accent)]"
                    : "text-[var(--text-muted)] hover:text-[var(--text)]"
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>
        ) : null}
      </div>
    </header>
  );
}
