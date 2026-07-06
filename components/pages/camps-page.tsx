import Link from "next/link";
import { campCategories, Locale, localizedPath } from "@/data/site";
import { CTA } from "@/components/site/cta";
import { PageHero } from "@/components/site/page-hero";
import { PageShell } from "@/components/site/page-shell";

export function CampsPage({ locale }: { locale: Locale }) {
  return <PageShell locale={locale}><PageHero eyebrow="Camps" title="School holiday and outdoor camps with depth" body="Our camps are designed for adventure, character and practical growth, not passive supervision." /><section className="px-5 py-16 lg:px-8"><div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-2">{campCategories.map((camp)=><article key={camp.title} className="rounded-lg border border-earth-200 bg-white p-7 shadow-soft"><h2 className="font-serif text-3xl font-semibold text-forest-900">{camp.title}</h2><div className="mt-4 flex flex-wrap gap-2"><span className="rounded-full bg-forest-50 px-3 py-1 text-sm font-semibold text-forest-700">{camp.age}</span><span className="rounded-full bg-earth-100 px-3 py-1 text-sm font-semibold text-earth-700">{camp.duration}</span></div><p className="mt-5 leading-7 text-forest-700">{camp.overview}</p><Link href={localizedPath(locale, "/contact")} className="mt-6 inline-block rounded-full bg-forest-900 px-5 py-2 text-sm font-bold text-white hover:bg-forest-700">Learn More</Link></article>)}</div></section><CTA locale={locale} /></PageShell>;
}
