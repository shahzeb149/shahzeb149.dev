import { ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";
import { projects } from "@/data/site";

export default function Work() {
  return (
    <section id="work" className="mx-auto max-w-6xl px-6 pb-28">
      <Reveal className="">
        <h2 className="font-display text-4xl font-semibold md:text-5xl">
          Selected work
        </h2>
      </Reveal>
      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {projects.map((p, i) => (
          <Reveal key={p.title} delay={(i % 2) * 0.12}>
            <article className="card flex h-full flex-col overflow-hidden rounded-2xl">
              <div className="relative h-40 border-b border-line bg-surface2">
                <div className="grid-bg absolute inset-0 opacity-60" />
                <div className="absolute inset-x-6 bottom-0 top-6 rounded-t-xl border border-b-0 border-line bg-surface p-4 shadow-sm">
                  <div className="flex gap-1.5">
                    <i className="h-2 w-2 rounded-full bg-line" />
                    <i className="h-2 w-2 rounded-full bg-line" />
                    <i className="h-2 w-2 rounded-full bg-line" />
                  </div>
                  <div className="grad mt-4 h-2.5 w-1/3 rounded-full" />
                  <div className="mt-3 h-2 w-3/4 rounded-full bg-line" />
                  <div className="mt-2 h-2 w-1/2 rounded-full bg-line" />
                </div>
              </div>
              <div className="flex flex-1 flex-col p-7">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="font-display text-2xl font-semibold">
                    {p.title}
                  </h3>
                  <span className="shrink-0 text-sm text-muted">{p.year}</span>
                </div>
                {p.status && (
                  <span className="mt-2 w-fit rounded-full border border-mint/40 px-3 py-0.5 text-xs font-medium text-mint">
                    {p.status}
                  </span>
                )}
                <p className="mt-4 flex-1 leading-relaxed text-muted">
                  {p.text}
                </p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {p.stack.map((s) => (
                    <li
                      key={s}
                      className="rounded-lg bg-ink/5 px-3 py-1 text-xs font-medium text-ink/80"
                    >
                      {s}
                    </li>
                  ))}
                </ul>
                {p.link && (
                  <a
                    href={p.link}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-6 inline-flex items-center gap-1 text-sm font-medium text-brand hover:text-mint"
                  >
                    Visit site <ArrowUpRight size={15} />
                  </a>
                )}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
