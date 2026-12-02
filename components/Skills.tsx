import Reveal from "./Reveal";
import { skills } from "@/data/site";

export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-6xl px-6 pb-28">
      <Reveal className="">
        <h2 className="font-display text-4xl font-semibold md:text-5xl">
          Skills
        </h2>
      </Reveal>
      <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {Object.entries(skills).map(([k, v], i) => (
          <Reveal key={k} delay={(i % 3) * 0.1}>
            <div className="card h-full rounded-2xl p-6">
              <h3 className="font-display text-lg font-semibold">{k}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {v.map((s) => (
                  <li
                    key={s}
                    className="rounded-lg border border-line bg-bg px-3 py-1 text-sm font-medium text-ink/80"
                  >
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
