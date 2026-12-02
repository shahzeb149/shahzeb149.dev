import BookButton from "./BookButton";
import { site, projects } from "@/data/site";

const stats = [
  [String(projects.length), "projects built"],
  ["2", "multi-tenant SaaS in progress"],
  ["RAG", "retrieval and AI systems"],
];

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="grid-bg absolute inset-0" />
      <div className="drift absolute left-1/2 top-0 h-96 w-[40rem] -translate-x-1/2 rounded-full bg-brand/15 blur-[140px]" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-6 pb-24 pt-20 lg:grid-cols-[1.15fr_1fr] lg:pt-28">
        <div>
          <p className="fade-up inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-1.5 text-sm text-muted">
            <span className="h-2 w-2 rounded-full bg-mint" /> Open to freelance
            projects
          </p>
          <h1 className="fade-up mt-7 font-display text-5xl font-semibold leading-[1.05] tracking-tight [animation-delay:.1s] md:text-7xl">
            I help startups build{" "}
            <span className="grad-text">SaaS products</span> and automate their
            business.
          </h1>
          <p className="fade-up mt-6 max-w-xl text-lg leading-relaxed text-muted [animation-delay:.2s]">
            From idea to launch, I build multi-tenant SaaS platforms, AI
            document systems and automations that remove manual work, using
            Django, FastAPI and Next.js.
          </p>
          <div className="fade-up mt-9 flex flex-wrap gap-4 [animation-delay:.3s]">
            <BookButton className="grad rounded-full px-7 py-3.5 font-medium text-white transition-opacity hover:opacity-90" />
            <a
              href="#work"
              className="rounded-full border border-line bg-surface px-7 py-3.5 font-medium transition-colors hover:border-brand"
            >
              View my work
            </a>
          </div>
          <dl className="fade-up mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-line pt-8 [animation-delay:.4s]">
            {stats.map(([n, l]) => (
              <div key={l}>
                <dt className="font-display text-3xl font-semibold">{n}</dt>
                <dd className="mt-1 text-sm text-muted">{l}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="fade-up [animation-delay:.3s]">
          <div className="float rounded-2xl border border-slate-800 bg-[#0b1220] p-1 shadow-2xl shadow-blue-900/20">
            <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
              <i className="h-3 w-3 rounded-full bg-red-400/70" />
              <i className="h-3 w-3 rounded-full bg-yellow-400/70" />
              <i className="h-3 w-3 rounded-full bg-green-400/70" />
              <span className="ml-3 text-xs text-slate-400">
                intellichat / retrieval.py
              </span>
            </div>
            <pre className="overflow-x-auto p-5 text-[13px] leading-7 text-slate-200">
              <code>
                <span className="text-sky-400">def</span>{" "}
                <span className="text-teal-300">answer</span>(question, tenant):
                {"\n"}
                {"    "}docs ={" "}
                <span className="text-teal-300">hybrid_search</span>({"\n"}
                {"        "}question, tenant,{"\n"}
                {"        "}dense=
                <span className="text-yellow-300">
                  &quot;sentence-transformers&quot;
                </span>
                ,{"\n"}
                {"        "}sparse=
                <span className="text-yellow-300">&quot;bm25&quot;</span>,{"\n"}
                {"    "}){"\n"}
                {"    "}ranked = <span className="text-teal-300">rerank</span>
                (question, docs){"\n"}
                {"    "}
                <span className="text-sky-400">return</span>{" "}
                <span className="text-teal-300">generate</span>(question,
                ranked,{"\n"}
                {"                    "}cite=
                <span className="text-sky-400">True</span>)
              </code>
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}
