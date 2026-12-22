"use client";

import { useState } from "react";

type FormState = {
  name: string;
  email: string;
  message: string;
};

const empty: FormState = { name: "", email: "", message: "" };

const inputClass =
  "mt-1.5 w-full rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)]/60 px-3.5 py-2.5 text-sm text-[var(--text)] outline-none transition placeholder:text-[var(--text-subtle)] focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent-soft)]";

export default function ContactForm({ email }: { email: string }) {
  const [form, setForm] = useState<FormState>(empty);
  const [opened, setOpened] = useState(false);

  const update = (field: keyof FormState, value: string) =>
    setForm((current) => ({ ...current, [field]: value }));

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const subject = encodeURIComponent(`Portfolio inquiry from ${form.name}`);
    const body = encodeURIComponent(
      `${form.message}\n\n— ${form.name}\n${form.email}`,
    );
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
    setOpened(true);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="panel p-6 shadow-xl shadow-[var(--shadow)] sm:p-7"
    >
      <div className="flex items-center justify-between">
        <h3 className="font-display text-lg font-bold text-[var(--text)]">
          Send a message
        </h3>
        <span className="font-mono text-[10px] text-[var(--text-subtle)]">// 05</span>
      </div>
      <p className="mt-1 text-sm text-[var(--text-muted)]">
        Opens your email app with the message ready to send.
      </p>
      <div className="mt-6 space-y-4">
        <div>
          <label
            htmlFor="contact-name"
            className="font-mono text-[11px] font-medium tracking-wide text-[var(--text-muted)] uppercase"
          >
            Your name
          </label>
          <input
            id="contact-name"
            name="name"
            required
            value={form.name}
            onChange={(event) => update("name", event.target.value)}
            placeholder="Jane Doe"
            className={inputClass}
          />
        </div>
        <div>
          <label
            htmlFor="contact-email"
            className="font-mono text-[11px] font-medium tracking-wide text-[var(--text-muted)] uppercase"
          >
            Email address
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            value={form.email}
            onChange={(event) => update("email", event.target.value)}
            placeholder="jane@example.com"
            className={inputClass}
          />
        </div>
        <div>
          <label
            htmlFor="contact-message"
            className="font-mono text-[11px] font-medium tracking-wide text-[var(--text-muted)] uppercase"
          >
            Message
          </label>
          <textarea
            id="contact-message"
            name="message"
            required
            rows={4}
            value={form.message}
            onChange={(event) => update("message", event.target.value)}
            placeholder="Tell me a little about your project..."
            className={`${inputClass} resize-y`}
          />
        </div>
      </div>
      <button type="submit" className="btn-primary mt-6 w-full px-5 py-3 text-sm">
        Open email app
        <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" className="h-4 w-4">
          <path
            fillRule="evenodd"
            d="M5.22 14.78a.75.75 0 0 1 0-1.06l7.22-7.22H5.75a.75.75 0 0 1 0-1.5h8.5a.75.75 0 0 1 .75.75v8.5a.75.75 0 0 1-1.5 0V6.56l-7.22 7.22a.75.75 0 0 1-1.06 0Z"
            clipRule="evenodd"
          />
        </svg>
      </button>
      {opened ? (
        <p
          role="status"
          className="animate-fade-in-up mt-4 rounded-xl border border-emerald-500/20 bg-emerald-500/10 px-3 py-2 text-sm text-emerald-600 dark:text-emerald-300"
        >
          Your email app should be opening. If it doesn&apos;t, email me directly at{" "}
          <a href={`mailto:${email}`} className="font-semibold underline">
            {email}
          </a>
          .
        </p>
      ) : null}
    </form>
  );
}
