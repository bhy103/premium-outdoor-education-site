export function SectionTitle({ eyebrow, title, body, align = "left" }: { eyebrow?: string; title: string; body?: string; align?: "left" | "center" }) {
  return (
    <div className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      {eyebrow && <p className="mb-3 text-sm font-semibold uppercase tracking-[0.24em] text-gold">{eyebrow}</p>}
      <h2 className="font-serif text-4xl font-semibold leading-tight text-forest-900 md:text-5xl">{title}</h2>
      {body && <p className="mt-5 text-lg leading-8 text-forest-700">{body}</p>}
    </div>
  );
}
