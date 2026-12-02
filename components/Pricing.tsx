import { Check } from "lucide-react";
import BookButton from "./BookButton";
import Reveal from "./Reveal";
import { pricing } from "@/data/site";

export default function Pricing() {
  return (
    <section id="pricing" className="mx-auto max-w-6xl px-6 pb-28">
      <Reveal className="">
        <h2 className="font-display text-4xl font-semibold md:text-5xl">
          Simple, transparent pricing
        </h2>
        <p className="mt-4 max-w-xl text-muted">
          Fixed prices after a free call. Need something bigger or AI-heavy? I
          will quote it per scope.
        </p>
      </Reveal>
      <div className="mt-12 grid gap-6 lg:grid-cols-3">
        {pricing.map((p, i) => (
          <Reveal key={p.name} delay={i * 0.12}>
            <div
              className={`card relative flex h-full flex-col rounded-2xl p-8 ${p.featured ? "!border-brand ring-2 ring-brand/20" : ""}`}
            >
              {p.featured && (
                <span className="grad absolute -top-3 left-8 rounded-full px-3 py-1 text-xs font-medium text-white">
                  Most popular
                </span>
              )}
              <h3 className="font-display text-xl font-semibold">{p.name}</h3>
              <p className="mt-6 text-sm text-muted">{p.note}</p>
              <p className="font-display text-5xl font-semibold">{p.price}</p>
              <p className="mt-2 text-sm text-muted">
                Typical delivery: {p.time}
              </p>
              <ul className="mt-6 flex-1 space-y-3">
                {p.items.map((it) => (
                  <li key={it} className="flex gap-3 text-sm">
                    <Check size={18} className="mt-0.5 shrink-0 text-mint" />
                    {it}
                  </li>
                ))}
              </ul>
              <BookButton
                className={`mt-8 rounded-full px-6 py-3 font-medium transition-opacity hover:opacity-90 ${p.featured ? "grad text-white" : "border border-line bg-bg"}`}
              >
                Get a quote
              </BookButton>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
