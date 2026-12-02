const tech = [
  "Python",
  "Django",
  "FastAPI",
  "Next.js",
  "TypeScript",
  "React",
  "PostgreSQL",
  "Tailwind CSS",
  "ChromaDB",
  "Gemini",
  "Node.js",
  "Docker",
];

export default function Marquee() {
  return (
    <div className="marquee-wrap overflow-hidden border-y border-line bg-surface py-5">
      <div className="marquee flex w-max gap-14 font-display text-lg font-medium text-ink/75">
        {[...tech, ...tech].map((t, i) => (
          <span key={i}>{t}</span>
        ))}
      </div>
    </div>
  );
}
