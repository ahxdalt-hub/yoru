"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { site } from "@/data/site";

const inputClasses =
  "w-full border-b border-paper/20 bg-transparent py-3 text-sm text-paper placeholder:text-mist/65 transition-colors focus:border-shu focus:outline-none";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    const subject = encodeURIComponent(`Hello YORU — from ${name || "a visitor"}`);
    const body = encodeURIComponent(`${message}\n\n— ${name}\n${email}`);
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
    setSent(true);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div className="grid gap-8 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="text-label text-mist/65">
            Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder="Your name"
            className={`${inputClasses} mt-2`}
          />
        </div>
        <div>
          <label htmlFor="email" className="text-label text-mist/65">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@example.com"
            className={`${inputClasses} mt-2`}
          />
        </div>
      </div>

      <div>
        <label htmlFor="message" className="text-label text-mist/65">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          placeholder="A few lines about your idea, question or project…"
          className={`${inputClasses} mt-2 resize-none`}
        />
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          className="group inline-flex items-center gap-3 self-start bg-paper px-6 py-3.5 text-label text-ink transition-colors duration-300 hover:bg-shu hover:text-paper"
        >
          <span>Send the message</span>
          <ArrowRight
            className="h-3.5 w-3.5 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1"
            strokeWidth={1.75}
          />
        </button>
        <p className="text-[11px] tracking-wide text-mist/65" aria-live="polite">
          {sent
            ? "Your email app should now be open with the message ready."
            : "Opens your email app with the message ready to send."}
        </p>
      </div>
    </form>
  );
}
