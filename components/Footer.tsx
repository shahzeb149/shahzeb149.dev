import { site } from "@/data/site";

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-8 text-sm text-muted">
        <p>© 2026 {site.name}</p>
        <div className="flex gap-6">
          {Object.entries(site.links).map(([l, h]) => (
            <a
              key={l}
              href={h}
              target="_blank"
              rel="noreferrer"
              className="font-medium transition-colors hover:text-ink"
            >
              {l}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
