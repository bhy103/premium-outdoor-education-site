import { detailedPrograms, Locale } from "@/data/site";
import { CTA } from "@/components/site/cta";
import { PageHero } from "@/components/site/page-hero";
import { PageShell } from "@/components/site/page-shell";

export function ProgramsPage({ locale }: { locale: Locale }) {
  return <PageShell locale={locale}><PageHero eyebrow="Programs" title="A structured curriculum for life beyond the classroom" body="Programs can run as stand-alone experiences or combine into longer pathways for students, families and schools." /><section className="px-5 py-16 lg:px-8"><div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-3">{detailedPrograms.map(({title,items,icon:Icon})=><article key={title} className="rounded-lg bg-white p-8 shadow-soft"><Icon className="mb-5 text-gold" size={34} /><h2 className="font-serif text-3xl font-semibold text-forest-900">{title}</h2><ul className="mt-6 grid gap-3">{items.map((item)=><li key={item} className="border-b border-earth-200 pb-3 text-forest-700">{item}</li>)}</ul></article>)}</div></section><CTA locale={locale} /></PageShell>;
}
