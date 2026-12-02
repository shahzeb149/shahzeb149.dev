import BookButton from "./BookButton";
import { site } from "@/data/site";

const nav = [
  ["Services", "#services"],
  ["Work", "#work"],
  ["Pricing", "#pricing"],
  ["Experience", "#experience"],
  ["Skills", "#skills"],
  ["Contact", "#contact"],
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-bg/70 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a
          href="#top"
          className="flex items-center gap-3 font-display text-lg font-semibold"
        >
          <span className="grad grid h-9 w-9 place-items-center rounded-xl text-sm font-bold text-white">
            MS
          </span>
          {site.name}
        </a>
        <nav className="flex items-center gap-7 text-sm">
          {nav.map(([l, h]) => (
            <a
              key={h}
              href={h}
              className="hidden font-medium text-muted transition-colors hover:text-ink xl:block"
            >
              {l}
            </a>
          ))}
          <BookButton className="grad rounded-full px-5 py-2 font-medium text-white transition-opacity hover:opacity-90" />
        </nav>
      </div>
    </header>
  );
}
