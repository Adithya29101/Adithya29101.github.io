const lines = [
  { text: "const developer = {", tone: "plain", delay: 120 },
  { text: '  name: "Adithya N P",', tone: "string", delay: 260 },
  { text: '  role: "MERN Stack Developer",', tone: "string", delay: 400 },
  { text: '  basedIn: "Calicut, Kerala, India",', tone: "string", delay: 540 },
  { text: '  education: "MSc Computer Science",', tone: "string", delay: 680 },
  { text: "  stack: [", tone: "plain", delay: 820 },
  { text: '    "React", "Next.js", "Node.js",', tone: "accent", delay: 960 },
  { text: '    "Express", "MongoDB", "TypeScript"', tone: "accent", delay: 1100 },
  { text: "  ],", tone: "plain", delay: 1240 },
  { text: '  status: "Open to opportunities",', tone: "highlight", delay: 1380 },
  { text: "};", tone: "plain", delay: 1520 },
  { text: "buildGreatProducts(developer); // ✓", tone: "comment", delay: 1680 },
];

const toneClass: Record<string, string> = {
  plain: "text-[var(--text)]/85",
  string: "text-emerald-400 dark:text-emerald-300",
  accent: "text-cyan-600 dark:text-cyan-300",
  highlight: "text-indigo-600 dark:text-indigo-300",
  comment: "text-[var(--text-subtle)]",
};

export default function TerminalCard() {
  return (
    <div className="relative">
      <div
        aria-hidden="true"
        className="aurora animate-float-slow -top-10 -right-10 h-56 w-56 opacity-70"
        style={{ background: "var(--aurora-1)" }}
      />

      <div className="panel relative overflow-hidden shadow-2xl shadow-[var(--shadow)]">
        {/* Window chrome */}
        <div className="flex items-center justify-between border-b border-[var(--border)] bg-[var(--panel-solid)]/80 px-4 py-3">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
          </div>
          <span className="font-mono text-[11px] text-[var(--text-subtle)]">
            adithya@portfolio:~/about.ts
          </span>
          <span className="font-mono text-[10px] text-emerald-500">● live</span>
        </div>

        {/* Code */}
        <div className="space-y-1.5 px-5 py-6 font-mono text-[12px] leading-6 sm:text-[13px]">
          {lines.map((line, index) => (
            <div
              key={index}
              className="animate-fade-in-up flex items-start gap-3"
              style={{ animationDelay: `${line.delay}ms` }}
            >
              <span className="w-5 shrink-0 select-none text-right text-[var(--text-subtle)]/60">
                {index + 1}
              </span>
              <span className={toneClass[line.tone]}>{line.text}</span>
            </div>
          ))}
          <div className="animate-fade-in-up flex items-center gap-3 pt-1" style={{ animationDelay: "1800ms" }}>
            <span className="w-5 shrink-0 text-right text-[var(--text-subtle)]/60">{lines.length + 1}</span>
            <span className="animate-blink inline-block h-4 w-2 bg-[var(--accent-2)]" />
          </div>
        </div>

        {/* Footer status bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] bg-[var(--panel-solid)]/60 px-5 py-3 font-mono text-[10px] text-[var(--text-subtle)]">
          <span>MERN · React · TypeScript</span>
          <span className="flex items-center gap-1.5">
            <span className="relative flex h-2 w-2">
              <span className="pulse-ring absolute inline-flex h-full w-full rounded-full bg-emerald-400" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            available for work
          </span>
        </div>
      </div>
    </div>
  );
}
