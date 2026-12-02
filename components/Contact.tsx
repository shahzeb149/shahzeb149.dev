import BookButton from "./BookButton";
import Reveal from "./Reveal";
import { site } from "@/data/site";

const field =
  "w-full rounded-xl border border-line bg-bg px-4 py-3 text-ink placeholder:text-muted focus:border-brand";

export default function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-6xl px-6 pb-24">
      <Reveal className="">
        <div className="relative overflow-hidden rounded-3xl border border-line bg-surface p-8 shadow-xl shadow-slate-900/5 md:p-14">
          <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand/15 blur-[110px]" />
          <div className="relative grid gap-12 md:grid-cols-2">
            <div>
              <h2 className="font-display text-4xl font-semibold md:text-5xl">
                Let&apos;s build your next product.
              </h2>
              <p className="mt-5 max-w-md text-muted">
                Book a free 30-minute intro call, or send a message and I will
                reply by email.
              </p>
              <BookButton className="grad mt-8 rounded-full px-7 py-3.5 font-medium text-white transition-opacity hover:opacity-90" />
              <p className="mt-6 text-muted">
                Email:{" "}
                <a
                  className="font-medium text-ink underline underline-offset-4"
                  href={`mailto:${site.email}`}
                >
                  {site.email}
                </a>
              </p>
            </div>
            <form action={site.formspree} method="POST" className="space-y-4">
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
              <textarea
                name="message"
                required
                rows={5}
                placeholder="What do you need built?"
                aria-label="Message"
                className={field}
              />
              <button
                type="submit"
                className="grad rounded-full px-7 py-3.5 font-medium text-white transition-opacity hover:opacity-90"
              >
                Send message
              </button>
            </form>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
