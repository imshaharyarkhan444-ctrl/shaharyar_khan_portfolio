
"use client";

import { useState } from "react";

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "error">("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));

    setStatus("sending");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) throw new Error();

      form.reset();
      setStatus("ok");
    } catch {
      setStatus("error");
    }
  }

  const field =
    "w-full rounded-2xl border border-white/15 bg-white/5 px-5 py-3.5 outline-none transition focus:border-orchid";

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-plum px-6 pb-10 pt-28 md:px-10 md:pt-40"
    >
      <div className="pointer-events-none absolute -right-24 top-10 h-96 w-96 rounded-full bg-orchid/25 blur-3xl" />

      <div className="relative grid gap-14 md:grid-cols-2">
        <div>
          <h2 className="font-display text-[clamp(2.4rem,6vw,5.5rem)] font-bold leading-[1.02]">
            Got a project in mind?
          </h2>

          <p className="mt-5 max-w-md text-white/70">
            I’m open to software developer roles in Karachi and to freelance
            projects. I usually reply within a day.
          </p>

          <div className="mt-8 space-y-2">
            <a
              href="mailto:imshaharyar.khan444@gmail.com"
              className="block text-lg hover:text-coral"
            >
              imshaharyar.khan444@gmail.com
            </a>

            <a
              href="tel:+923222970998"
              className="block text-lg hover:text-coral"
            >
              +92 322 2970998
            </a>
          </div>

          <div className="mt-8 flex gap-3">
            <a
              href="https://linkedin.com/in/shaharyar-khan-28bba1403"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-white/30 px-5 py-2 text-sm hover:bg-white hover:text-night"
            >
              LinkedIn
            </a>

            <a
              href="https://github.com/imshaharyarkhan444-ctrl"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-white/30 px-5 py-2 text-sm hover:bg-white hover:text-night"
            >
              GitHub
            </a>
          </div>
        </div>

        <form
          onSubmit={onSubmit}
          className="space-y-4"
          suppressHydrationWarning
        >
          <label className="block" suppressHydrationWarning>
            <span className="mb-1.5 block text-sm text-white/70">
              Your name
            </span>
            <input
              name="name"
              required
              maxLength={80}
              className={field}
              suppressHydrationWarning
            />
          </label>

          <label className="block" suppressHydrationWarning>
            <span className="mb-1.5 block text-sm text-white/70">
              Your email
            </span>
            <input
              name="email"
              type="email"
              required
              maxLength={120}
              className={field}
              suppressHydrationWarning
            />
          </label>

          <label className="block" suppressHydrationWarning>
            <span className="mb-1.5 block text-sm text-white/70">
              Message
            </span>
            <textarea
              name="message"
              required
              rows={5}
              maxLength={2000}
              className={field}
              suppressHydrationWarning
            />
          </label>

          <input
            name="website"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="absolute -left-[9999px] h-0 w-0 opacity-0"
            suppressHydrationWarning
          />

          <button
            disabled={status === "sending"}
            className="rounded-full bg-coral px-8 py-3 font-medium transition hover:brightness-110 disabled:opacity-60"
            suppressHydrationWarning
          >
            {status === "sending" ? "Sending..." : "Send message"}
          </button>

          <p role="status" aria-live="polite" className="text-sm">
            {status === "ok" && (
              <span className="text-white/80">
                Message sent. I’ll reply soon.
              </span>
            )}

            {status === "error" && (
              <span className="text-coral">
                Couldn’t send. Please email me directly instead.
              </span>
            )}
          </p>
        </form>
      </div>

      <footer className="relative mt-24 flex flex-col justify-between gap-2 border-t border-white/10 pt-6 text-sm text-white/50 md:flex-row">
        <span>© 2026 Shaharyar Khan</span>
        <span>Karachi, Pakistan</span>
      </footer>
    </section>
  );
}
