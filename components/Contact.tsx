import Reveal from "./Reveal";
import ContactPanel from "./ContactPanel";
import { site } from "@/data/site";

export default function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-6xl px-6 pb-24">
      <Reveal className="">
        <div className="relative overflow-hidden rounded-3xl border border-line bg-surface p-8 shadow-xl shadow-slate-900/5 md:p-14">
          <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand/15 blur-[110px]" />
          <div className="relative grid gap-12 lg:grid-cols-[1fr_1.2fr]">
            <div>
              <h2 className="font-display text-4xl font-semibold md:text-5xl">
                Let&apos;s build your next product.
              </h2>
              <p className="mt-5 max-w-md text-muted">
                Pick a time that suits you for a free 30-minute intro call, or
                send me a message with your project details and I will reply by
                email.
              </p>
              <p className="mt-8 text-sm text-muted">Prefer email directly?</p>
              <a
                className="font-medium text-ink underline underline-offset-4"
                href={`mailto:${site.email}`}
              >
                {site.email}
              </a>
            </div>
            <ContactPanel />
          </div>
        </div>
      </Reveal>
    </section>
  );
}
