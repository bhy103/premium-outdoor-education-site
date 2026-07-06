export function PageHero({ eyebrow, title, body }: { eyebrow: string; title: string; body?: string }) {
  return (
    <section className="bg-white px-5 py-16 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-4xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.24em] text-gold">{eyebrow}</p>
          <h1 className="font-serif text-5xl font-semibold leading-none text-forest-900 md:text-7xl">{title}</h1>
          {body && <p className="mt-6 max-w-3xl text-lg leading-8 text-forest-700 md:text-xl">{body}</p>}
        </div>
      </div>
    </section>
  );
}
