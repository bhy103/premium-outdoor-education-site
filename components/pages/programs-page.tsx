import { getSiteContent, Locale } from "@/data/site";
import { CTA } from "@/components/site/cta";
import { PageHero } from "@/components/site/page-hero";
import { PageShell } from "@/components/site/page-shell";
import { SectionTitle } from "@/components/site/section-title";

export function ProgramsPage({ locale }: { locale: Locale }) {
  const content = getSiteContent(locale);
  return <PageShell locale={locale}><PageHero eyebrow={content.programsPage.eyebrow} title={content.programsPage.title} body={content.programsPage.body} /><section className="px-5 py-16 lg:px-8"><div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-3">{content.detailedPrograms.map(({title,intro,items,icon:Icon})=><article key={title} className="rounded-lg bg-white p-8 shadow-soft"><Icon className="mb-5 text-gold" size={34} /><h2 className="font-serif text-3xl font-semibold text-forest-900">{title}</h2><p className="mt-3 leading-7 text-forest-700">{intro}</p><ul className="mt-6 grid gap-3">{items.map((item)=><li key={item} className="border-b border-earth-200 pb-3 text-forest-700">{item}</li>)}</ul></article>)}</div></section><section className="bg-white px-5 py-20 lg:px-8"><div className="mx-auto max-w-7xl"><SectionTitle eyebrow={locale === "zh" ? "学习成果" : "Outcomes"} title={content.programsPage.outcomesTitle} /><div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{content.programsPage.outcomes.map((item)=><div key={item} className="rounded-lg border border-earth-200 bg-earth-50 p-5 font-semibold text-forest-900">{item}</div>)}</div></div></section><CTA locale={locale} /></PageShell>;
}
