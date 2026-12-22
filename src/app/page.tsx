import BackToTop from "@/components/back-to-top";
import ContactForm from "@/components/contact-form";
import CopyEmail from "@/components/copy-email";
import ProjectGallery from "@/components/project-gallery";
import Reveal from "@/components/reveal";
import RotatingText from "@/components/rotating-text";
import SiteHeader from "@/components/site-header";
import SpotlightCard from "@/components/spotlight-card";
import StatCounter from "@/components/stat-counter";
import TechMarquee from "@/components/tech-marquee";
import TerminalCard from "@/components/terminal-card";
import {
  education,
  experience,
  projects,
  site,
  skills,
  strengths,
} from "@/lib/portfolio";

function SectionHeading({
  index,
  eyebrow,
  title,
  description,
}: {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="max-w-2xl">
      <div className="flex items-center gap-3">
        <span className="font-mono text-xs font-bold text-[var(--accent-2)]">{index}</span>
        <span className="h-px w-8 bg-gradient-to-r from-indigo-500 to-cyan-400" />
        <span className="eyebrow">{eyebrow}</span>
      </div>
      <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-[var(--text)] sm:text-5xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-base leading-8 text-[var(--text-muted)]">
          {description}
        </p>
      ) : null}
    </div>
  );
}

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

const navItems = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

const skillStyles = [
  "from-indigo-500 to-violet-500",
  "from-cyan-500 to-blue-500",
  "from-violet-500 to-fuchsia-500",
  "from-emerald-500 to-teal-500",
];

const quickFacts = [
  { label: "Based in", value: site.location },
  { label: "Degree", value: "MSc Computer Science" },
  { label: "Focus", value: "MERN Stack & React" },
  { label: "Availability", value: site.availability },
];

export default function Home() {
  return (
    <div className="min-h-screen">
      <SiteHeader
        name={site.name}
        initials={site.initials}
        items={navItems}
        resumeUrl={site.resumeUrl}
      />

      <main id="top">
        {/* ---------- Hero ---------- */}
        <section className="relative overflow-hidden pb-20 pt-16 sm:pb-28 sm:pt-24 lg:pt-28">
          {/* Ambient gradient atmosphere */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            <div
              className="aurora animate-float-slow -top-32 right-[-6rem] h-[30rem] w-[30rem]"
              style={{ background: "var(--aurora-1)" }}
            />
            <div
              className="aurora animate-float-slow top-40 left-[-10rem] h-[26rem] w-[26rem] [animation-delay:4s]"
              style={{ background: "var(--aurora-2)" }}
            />
            <div
              className="aurora animate-float-slow right-1/3 bottom-0 h-[22rem] w-[22rem] [animation-delay:8s]"
              style={{ background: "var(--aurora-3)" }}
            />
            <div
              className="absolute inset-x-0 bottom-0 h-40"
              style={{ background: "linear-gradient(to bottom, transparent, var(--bg))" }}
            />
          </div>

          <div className="relative mx-auto grid max-w-6xl gap-16 px-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
            <div>
              {/* Status badge */}
              <div className="inline-flex items-center gap-2.5 rounded-full border border-[var(--border-strong)] bg-[var(--panel)] px-4 py-2 backdrop-blur-xl">
                <span className="relative flex h-2 w-2">
                  <span className="pulse-ring absolute inline-flex h-full w-full rounded-full bg-emerald-400" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                <span className="font-mono text-[11px] font-medium text-[var(--text-muted)]">
                  {site.availability}
                </span>
              </div>

              <p className="animate-fade-in-up mt-10 font-mono text-xs tracking-[0.2em] text-[var(--text-subtle)] uppercase">
                // 01 — Introduction
              </p>
              <h1 className="animate-fade-in-up mt-4 font-display text-5xl font-bold tracking-tight sm:text-7xl">
                <span className="block text-[var(--text-subtle)] text-2xl font-medium sm:text-3xl">
                  Hi, I&apos;m
                </span>
                <span className="font-name text-gradient mt-2 block leading-[1.05] tracking-tight">
                  {site.name}
                </span>
                <span className="mt-3 block text-2xl font-semibold sm:text-4xl">
                  <RotatingText words={site.rotatingRoles} />
                </span>
              </h1>
              <p className="mt-7 max-w-xl text-base leading-8 text-[var(--text-muted)] sm:text-lg">
                {site.tagline}
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-3">
                <a href="#projects" className="btn-primary px-6 py-3.5 text-sm">
                  View my work
                  <ArrowIcon className="h-4 w-4" />
                </a>
                <a
                  href={site.resumeUrl}
                  target={site.resumeUrl.startsWith("http") ? "_blank" : undefined}
                  rel={site.resumeUrl.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="btn-ghost px-6 py-3.5 text-sm"
                >
                  Download resume
                  <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" className="h-4 w-4">
                    <path d="M10.75 2.75a.75.75 0 0 0-1.5 0v8.19L6.22 7.91a.75.75 0 0 0-1.06 1.06l4.25 4.25a.75.75 0 0 0 1.06 0l4.25-4.25a.75.75 0 1 0-1.06-1.06l-2.91 2.94V2.75ZM4 14a.75.75 0 0 0-.75.75v.5A2.75 2.75 0 0 0 6 18h8a2.75 2.75 0 0 0 2.75-2.75v-.5a.75.75 0 0 0-1.5 0v.5c0 .69-.56 1.25-1.25 1.25H6c-.69 0-1.25-.56-1.25-1.25v-.5A.75.75 0 0 0 4 14Z" />
                  </svg>
                </a>
                <CopyEmail email={site.email} />
              </div>

              {/* Stats strip */}
              <div className="panel mt-14 overflow-hidden">
                <div className="h-[2px] w-full bg-gradient-to-r from-indigo-500 via-cyan-400 to-fuchsia-500" />
                <div className="grid grid-cols-2 gap-6 px-6 py-6 sm:grid-cols-4">
                  {site.stats.map((stat) => (
                    <StatCounter
                      key={stat.label}
                      value={stat.value}
                      suffix={stat.suffix}
                      label={stat.label}
                    />
                  ))}
                </div>
              </div>
            </div>

            <div className="animate-fade-in-up" style={{ animationDelay: "180ms" }}>
              <TerminalCard />
            </div>
          </div>

          <a
            href="#about"
            aria-label="Scroll to about section"
            className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1 font-mono text-[10px] tracking-widest text-[var(--text-subtle)] uppercase transition hover:text-[var(--accent-2)] sm:flex"
          >
            Scroll
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              aria-hidden="true"
              className="animate-bounce-down h-4 w-4"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="m6 9 6 6 6-6" />
            </svg>
          </a>
        </section>

        {/* ---------- Tech marquee ---------- */}
        <TechMarquee
          items={[
            "React.js",
            "Next.js",
            "Node.js",
            "Express.js",
            "MongoDB",
            "TypeScript",
            "JavaScript",
            "Tailwind CSS",
            "Redux",
            "REST APIs",
            "Figma",
            "Git",
            "Docker",
            "AWS",
          ]}
        />

        {/* ---------- About ---------- */}
        <section id="about" className="scroll-mt-24 py-20 sm:py-28">
          <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
            <Reveal>
              <SectionHeading
                index="02"
                eyebrow="About"
                title="A bit about me"
                description="The short version of my story, and what I care about when I build."
              />
              <div className="panel mt-8 overflow-hidden">
                <div className="h-1 w-full bg-gradient-to-r from-indigo-500 via-cyan-400 to-fuchsia-500" />
                <dl className="divide-y divide-[var(--border)] px-6">
                  {quickFacts.map((fact) => (
                    <div key={fact.label} className="flex flex-col gap-1 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                      <dt className="font-mono text-[11px] tracking-wider text-[var(--text-subtle)] uppercase">
                        {fact.label}
                      </dt>
                      <dd className="text-sm font-semibold text-[var(--text)]">{fact.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </Reveal>
            <Reveal delay={100}>
              <div className="space-y-6 text-base leading-8 text-[var(--text-muted)]">
                {site.about.map((paragraph, index) => (
                  <p
                    key={paragraph}
                    className={index === 0 ? "text-lg text-[var(--text)]" : undefined}
                  >
                    {paragraph}
                  </p>
                ))}
                <div className="flex flex-wrap gap-3 pt-2">
                  <a href="#contact" className="btn-primary px-5 py-2.5 text-sm">
                    Work with me
                    <ArrowIcon className="h-4 w-4" />
                  </a>
                  <a href="#projects" className="btn-ghost px-5 py-2.5 text-sm">
                    See my projects
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        <div className="mx-auto max-w-6xl px-6">
          <div className="gradient-line" />
        </div>

        {/* ---------- Skills ---------- */}
        <section id="skills" className="scroll-mt-24 py-20 sm:py-28">
          <div className="mx-auto max-w-6xl px-6">
            <Reveal>
              <SectionHeading
                index="03"
                eyebrow="Skills"
                title="Tools I work with"
                description="The technologies and practices I use to build full-stack applications."
              />
            </Reveal>
            <div className="mt-12 grid gap-6 md:grid-cols-2">
              {skills.map((group, groupIndex) => (
                <Reveal key={group.label} delay={groupIndex * 80}>
                  <SpotlightCard className="h-full p-6 sm:p-7">
                    <div className="flex items-start justify-between">
                      <div
                        className={`flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${skillStyles[groupIndex % skillStyles.length]} font-display text-lg font-bold text-white shadow-lg shadow-indigo-500/20`}
                      >
                        {group.label.slice(0, 1)}
                      </div>
                      <span className="font-mono text-[11px] text-[var(--text-subtle)]">
                        {String(group.items.length).padStart(2, "0")} skills
                      </span>
                    </div>
                    <h3 className="mt-5 font-display text-xl font-bold text-[var(--text)]">
                      {group.label}
                    </h3>
                    <p className="mt-1 text-sm leading-6 text-[var(--text-muted)]">
                      {group.description}
                    </p>
                    <ul className="mt-6 flex flex-wrap gap-2">
                      {group.items.map((item) => (
                        <li key={item} className="chip">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </SpotlightCard>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- Projects ---------- */}
        <section id="projects" className="scroll-mt-24 py-20 sm:py-28">
          <div className="mx-auto max-w-6xl px-6">
            <Reveal>
              <SectionHeading
                index="04"
                eyebrow="Projects"
                title="Projects & repositories"
                description="Full-stack applications, internship work, and selected projects from my GitHub."
              />
            </Reveal>
            <div className="mt-12">
              <ProjectGallery
                projects={projects.map((project) => ({
                  ...project,
                  source:
                    project.source ??
                    site.socials.find((social) => social.label === "GitHub")?.href,
                }))}
              />
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-6xl px-6">
          <div className="gradient-line" />
        </div>

        {/* ---------- Experience ---------- */}
        <section id="experience" className="scroll-mt-24 py-20 sm:py-28">
          <div className="mx-auto max-w-6xl px-6">
            <Reveal>
              <SectionHeading
                index="05"
                eyebrow="Experience"
                title="Where I've worked"
                description="A timeline of the internships that shaped how I build today."
              />
            </Reveal>
            <div className="relative mt-14">
              <div
                aria-hidden="true"
                className="absolute top-2 bottom-2 left-[7px] w-[2px] rounded-full bg-gradient-to-b from-indigo-500 via-cyan-400 to-fuchsia-500 sm:left-[171px]"
              />
              <div className="space-y-10">
                {experience.map((item, index) => (
                  <Reveal key={`${item.company}-${item.role}`} delay={index * 100}>
                    <div className="relative grid gap-4 pl-8 sm:grid-cols-[180px_1fr] sm:gap-8 sm:pl-0">
                      <span
                        aria-hidden="true"
                        className="absolute top-2 left-0 h-4 w-4 rounded-full border-[3px] border-[var(--accent)] bg-[var(--bg)] shadow-[0_0_16px_rgba(129,140,248,0.8)] sm:left-[164px]"
                      />
                      <div className="sm:pt-2">
                        <p className="font-mono text-xs font-semibold tracking-wide text-[var(--accent-2)]">
                          {item.period}
                        </p>
                        <p className="mt-1 text-sm text-[var(--text-subtle)]">
                          {item.location}
                        </p>
                        {index === 0 ? (
                          <span className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-indigo-500/20 to-cyan-500/20 px-2.5 py-1 font-mono text-[10px] font-semibold text-[var(--accent-2)] uppercase">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                            Current
                          </span>
                        ) : null}
                      </div>
                      <SpotlightCard className="p-6 sm:p-7">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h3 className="font-display text-xl font-bold text-[var(--text)]">
                            {item.role}
                          </h3>
                          <span className="font-mono text-xs font-medium text-[var(--accent)]">
                            {item.company}
                          </span>
                        </div>
                        <p className="mt-2 text-sm leading-7 text-[var(--text-muted)]">
                          {item.summary}
                        </p>
                        <ul className="mt-5 space-y-2.5">
                          {item.achievements.map((achievement) => (
                            <li
                              key={achievement}
                              className="flex items-start gap-2.5 text-sm leading-6 text-[var(--text-muted)]"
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
                              {achievement}
                            </li>
                          ))}
                        </ul>
                        <div className="mt-6 flex flex-wrap gap-1.5">
                          {item.tech.map((tech) => (
                            <span key={tech} className="chip">
                              {tech}
                            </span>
                          ))}
                        </div>
                      </SpotlightCard>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ---------- Education & strengths ---------- */}
        <section className="scroll-mt-24 py-20 sm:py-28">
          <div className="mx-auto max-w-6xl px-6">
            <div className="grid gap-12 lg:grid-cols-2 lg:gap-14">
              <Reveal>
                <SectionHeading index="06" eyebrow="Education" title="Where I learned" />
                <div className="mt-8 space-y-4">
                  {education.map((item, index) => (
                    <SpotlightCard key={item.degree} className="overflow-hidden p-6">
                      <div
                        className={`absolute inset-y-0 left-0 w-1 bg-gradient-to-b ${skillStyles[index % skillStyles.length]}`}
                      />
                      <p className="font-mono text-xs font-semibold text-[var(--accent-2)]">
                        {item.period}
                      </p>
                      <h3 className="mt-2 font-display text-lg font-bold text-[var(--text)]">
                        {item.degree}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-[var(--text-muted)]">
                        {item.school}
                      </p>
                      <p className="mt-3 text-sm leading-7 text-[var(--text-subtle)]">
                        {item.detail}
                      </p>
                    </SpotlightCard>
                  ))}
                </div>
              </Reveal>
              <Reveal delay={100}>
                <SectionHeading
                  index="07"
                  eyebrow="How I work"
                  title="Core strengths"
                  description="The habits and soft skills I bring to every team and project."
                />
                <div className="mt-8 space-y-3">
                  {strengths.map((item, index) => (
                    <SpotlightCard key={item.name} className="flex items-start gap-4 p-5">
                      <span className="font-mono text-xs font-bold text-gradient">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <div>
                        <h3 className="font-display text-base font-bold text-[var(--text)]">
                          {item.name}
                        </h3>
                        <p className="mt-1 text-sm leading-6 text-[var(--text-muted)]">
                          {item.description}
                        </p>
                      </div>
                    </SpotlightCard>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ---------- Contact ---------- */}
        <section id="contact" className="scroll-mt-24 px-4 pb-20 sm:px-6 sm:pb-24">
          <div className="mx-auto max-w-6xl">
            <Reveal>
              <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-indigo-600 via-violet-600 to-cyan-600 p-8 shadow-2xl shadow-indigo-900/25 sm:p-12">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 opacity-30"
                  style={{
                    backgroundImage:
                      "radial-gradient(circle at 1px 1px, rgba(255,255,255,.45) 1px, transparent 0)",
                    backgroundSize: "24px 24px",
                  }}
                />
                <div
                  aria-hidden="true"
                  className="aurora -top-24 -right-20 h-80 w-80 bg-fuchsia-400/40"
                />
                <div
                  aria-hidden="true"
                  className="aurora -bottom-24 left-1/3 h-72 w-72 bg-cyan-300/30"
                />

                <div className="relative grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-14">
                  <div>
                    <span className="font-mono text-xs font-bold tracking-[0.22em] text-white/75 uppercase">
                      // 08 — Contact
                    </span>
                    <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
                      Let&apos;s build something{" "}
                      <span className="bg-gradient-to-r from-cyan-200 to-white bg-clip-text text-transparent">
                        together.
                      </span>
                    </h2>
                    <p className="mt-5 max-w-xl text-base leading-8 text-white/85">
                      I&apos;m always happy to chat about new projects, internship and
                      full-stack opportunities, or ideas. Reach out directly or send a
                      message below.
                    </p>
                    <div className="mt-8 flex flex-wrap gap-3">
                      <CopyEmail email={site.email} />
                      {site.socials.map((social) => (
                        <a
                          key={social.label}
                          href={social.href}
                          target={social.href.startsWith("http") ? "_blank" : undefined}
                          rel={social.href.startsWith("http") ? "noopener noreferrer" : undefined}
                          className="inline-flex items-center gap-1.5 rounded-xl border border-white/30 bg-white/10 px-4 py-2.5 text-sm font-medium text-white backdrop-blur transition hover:bg-white/20"
                        >
                          {social.label}
                          <ArrowIcon className="h-4 w-4" />
                        </a>
                      ))}
                    </div>
                  </div>
                  <ContactForm email={site.email} />
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="border-t border-[var(--border)] bg-[var(--panel)]">
        <div className="mx-auto flex max-w-6xl flex-col gap-5 px-6 py-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 via-violet-500 to-cyan-400 font-mono text-[10px] font-bold text-white">
              {site.initials}
            </span>
            <p className="font-mono text-xs text-[var(--text-muted)]">
              © {new Date().getFullYear()} {site.name} · Built with Next.js &amp; Tailwind CSS
            </p>
          </div>
          <div className="flex items-center gap-5">
            {site.socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target={social.href.startsWith("http") ? "_blank" : undefined}
                rel={social.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="font-mono text-xs text-[var(--text-muted)] transition hover:text-[var(--accent-2)]"
              >
                {social.label}
              </a>
            ))}
          </div>
        </div>
      </footer>

      <BackToTop />
    </div>
  );
}
