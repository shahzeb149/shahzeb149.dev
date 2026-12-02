"use client";
import { useState } from "react";
import CalEmbed from "./CalEmbed";
import ContactForm from "./ContactForm";

const tabs = [
  ["book", "Book a call"],
  ["message", "Send a message"],
] as const;

export default function ContactPanel() {
  const [tab, setTab] = useState<(typeof tabs)[number][0]>("book");

  return (
    <div>
      <div
        role="tablist"
        className="mb-5 inline-flex rounded-full border border-line bg-bg p-1"
      >
        {tabs.map(([id, label]) => (
          <button
            key={id}
            role="tab"
            aria-selected={tab === id}
            onClick={() => setTab(id)}
            className={`rounded-full px-5 py-2 text-sm font-medium transition-colors ${tab === id ? "grad text-white" : "text-muted hover:text-ink"}`}
          >
            {label}
          </button>
        ))}
      </div>
      {tab === "book" ? <CalEmbed /> : <ContactForm />}
    </div>
  );
}
