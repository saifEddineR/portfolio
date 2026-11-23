"use client";

import { useState, type FormEvent } from "react";

type Status = "idle" | "sending" | "sent" | "error";

/** Posts to Formspree. Without an endpoint (TODO in data/site.ts) the form shows as not connected yet. */
export function ContactForm({ endpoint }: { endpoint: string | null }) {
  const [status, setStatus] = useState<Status>("idle");
  const disabled = !endpoint || status === "sending";

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!endpoint) return;

    const form = event.currentTarget;
    setStatus("sending");
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      if (!response.ok) throw new Error(`Formspree responded ${response.status}`);
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" aria-describedby="contact-form-status">
      {!endpoint && (
        <p className="todo block px-3 py-2">
          TODO: add your Formspree form ID in data/site.ts to turn this form on.
        </p>
      )}

      <div>
        <label htmlFor="contact-name" className="block text-[0.9375rem] font-medium">
          Name
        </label>
        <input id="contact-name" name="name" type="text" autoComplete="name" required className="field mt-1.5" />
      </div>

      <div>
        <label htmlFor="contact-email" className="block text-[0.9375rem] font-medium">
          Email
        </label>
        <input
          id="contact-email"
          name="email"
          type="email"
          autoComplete="email"
          spellCheck={false}
          required
          className="field mt-1.5"
        />
      </div>

      <div>
        <label htmlFor="contact-message" className="block text-[0.9375rem] font-medium">
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          autoComplete="off"
          required
          className="field mt-1.5 resize-y"
        />
      </div>

      {/* Honeypot for spam bots, hidden from people and screen readers. Formspree ignores submissions that fill it. */}
      <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" className="btn btn-primary disabled:cursor-not-allowed disabled:opacity-60" disabled={disabled}>
          {status === "sending" ? "Sending…" : "Send message"}
        </button>
        <p id="contact-form-status" role="status" className="text-[0.9375rem]">
          {status === "sent" && "Message sent. I’ll reply by email."}
          {status === "error" && (
            <span className="text-ink">
              Message not sent. Check your connection and try again, or email me directly.
            </span>
          )}
        </p>
      </div>
    </form>
  );
}
