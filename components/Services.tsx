import { Boxes, Workflow, BrainCircuit, ServerCog } from "lucide-react";
import Reveal from "./Reveal";
import { services } from "@/data/site";

const icons = [Boxes, Workflow, BrainCircuit, ServerCog];

export default function Services() {
  return (
    <section id="services" className="mx-auto max-w-6xl px-6 py-28">
      <Reveal className="">
        <h2 className="font-display text-4xl font-semibold md:text-5xl">
          What I can build for you
        </h2>
      </Reveal>
      <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {services.map((s, i) => {
          const Icon = icons[i];
          return (
            <Reveal key={s.title} delay={i * 0.1}>
              <div className="card h-full rounded-2xl p-7">
                <span className="grad grid h-12 w-12 place-items-center rounded-xl text-white">
                  <Icon size={22} />
                </span>
                <h3 className="mt-6 font-display text-xl font-semibold">
                  {s.title}
                </h3>
                <p className="mt-3 leading-relaxed text-muted">{s.text}</p>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
