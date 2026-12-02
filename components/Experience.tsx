import Reveal from "./Reveal";
import { experience } from "@/data/site";

export default function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-6xl px-6 pb-28">
      <Reveal className="">
        <h2 className="font-display text-4xl font-semibold md:text-5xl">
          Experience
        </h2>
      </Reveal>
      <ol className="relative mt-12 space-y-6 border-l border-line pl-8">
        {experience.map((e) => (
          <li key={e.role} className="relative">
            <span className="grad absolute -left-[41px] top-9 h-4 w-4 rounded-full ring-4 ring-bg" />
            <Reveal className="">
              <div className="card rounded-2xl p-7">
                <p className="text-sm font-medium text-mint">{e.period}</p>
                <h3 className="mt-1 font-display text-2xl font-semibold">
                  {e.role}
                </h3>
                <p className="text-muted">{e.org}</p>
                <ul className="mt-5 list-disc space-y-2 pl-5 leading-relaxed text-muted marker:text-brand">
                  {e.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
