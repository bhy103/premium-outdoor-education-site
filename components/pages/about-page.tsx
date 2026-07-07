import { getSiteContent, Locale } from "@/data/site";
import { CTA } from "@/components/site/cta";
import { PageHero } from "@/components/site/page-hero";
import { PageShell } from "@/components/site/page-shell";
import { SectionTitle } from "@/components/site/section-title";

export function AboutPage({ locale }: { locale: Locale }) {
  const content = getSiteContent(locale);
  return <PageShell locale={locale}><PageHero eyebrow={content.about.eyebrow} title={content.about.title} body={content.about.body} /><section className="px-5 py-16 lg:px-8"><div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-3">{content.about.cards.map((item)=><article key={item.title} className="rounded-lg bg-white p-7 shadow-soft"><h2 className="font-serif text-3xl font-semibold text-forest-900">{item.title}</h2><p className="mt-4 leading-7 text-forest-700">{item.body}</p></article>)}</div></section><section className="bg-forest-50 px-5 py-20 lg:px-8"><div className="mx-auto max-w-7xl"><SectionTitle eyebrow={locale === "zh" ? "核心价值" : "Values"} title={content.about.valuesTitle} /><div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{content.values.map((value)=><div key={value} className="rounded-lg border border-earth-200 bg-white p-6 font-serif text-3xl font-semibold text-forest-900 shadow-soft">{value}</div>)}</div></div></section><section className="bg-white px-5 py-20 lg:px-8"><div className="mx-auto max-w-7xl"><SectionTitle eyebrow={locale === "zh" ? "教育方式" : "Approach"} title={content.about.principlesTitle} /><div className="mt-10 grid gap-5 md:grid-cols-4">{content.about.principles.map((item,index)=><div key={item} className="rounded-lg border border-earth-200 p-6"><p className="text-sm font-semibold text-gold">0{index + 1}</p><h3 className="mt-3 text-lg font-semibold text-forest-900">{item}</h3></div>)}</div></div></section><CTA locale={locale} /></PageShell>;
}
