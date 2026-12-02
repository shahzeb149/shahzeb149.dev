"use client";
import { useState } from "react";
import emailjs from "@emailjs/browser";
import { site } from "@/data/site";

const field =
  "w-full rounded-xl border border-line bg-bg px-4 py-3 text-ink placeholder:text-muted focus:border-brand";
type Status = "idle" | "sending" | "sent" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if ((form.elements.namedItem("_gotcha") as HTMLInputElement)?.value) return; // spam trap
    setStatus("sending");
    try {
      await emailjs.sendForm(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
        form,
        { publicKey: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY! },
      );
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="rounded-2xl border border-mint/40 bg-mint/5 p-8">
        <h3 className="font-display text-2xl font-semibold">Message sent</h3>
        <p className="mt-2 text-muted">
          Thanks for reaching out. I will reply to your email soon.
        </p>
        <button
          onClick={() => setStatus("idle")}
          className="mt-5 text-sm font-medium text-brand underline underline-offset-4"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <input
        type="text"
        name="_gotcha"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />
      <input
        name="name"
        required
        placeholder="Your name"
        aria-label="Your name"
        className={field}
      />
      <input
        name="email"
        type="email"
        required
        placeholder="Your email"
        aria-label="Your email"
        className={field}
      />
      <select
        name="need"
        aria-label="What do you need"
        defaultValue=""
        required
        className={field}
      >
        <option value="" disabled>
          What do you need?
        </option>
        <option>Business website</option>
        <option>Business automation</option>
        <option>SaaS product / MVP</option>
        <option>AI / RAG system</option>
        <option>Something else</option>
      </select>
      <textarea
        name="message"
        required
        rows={5}
        placeholder="Tell me about your project"
        aria-label="Message"
        className={field}
      />
      <button
        type="submit"
        disabled={status === "sending"}
        className="grad rounded-full px-7 py-3.5 font-medium text-white transition-opacity hover:opacity-90 disabled:opacity-60"
      >
        {status === "sending" ? "Sending..." : "Send message"}
      </button>
      {status === "error" && (
        <p role="alert" className="text-sm text-red-600">
          Something went wrong. Please email me directly at{" "}
          <a className="underline" href={`mailto:${site.email}`}>
            {site.email}
          </a>
          .
        </p>
      )}
    </form>
  );
}
