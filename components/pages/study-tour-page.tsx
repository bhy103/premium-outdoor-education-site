import { CheckCircle2 } from "lucide-react";
import { getSiteContent, Locale } from "@/data/site";
import { CTA } from "@/components/site/cta";
import { PageHero } from "@/components/site/page-hero";
import { PageShell } from "@/components/site/page-shell";

export function StudyTourPage({ locale }: { locale: Locale }) {
  const content = getSiteContent(locale);
  return <PageShell locale={locale}><PageHero eyebrow={content.studyTour.eyebrow} title={content.studyTour.title} body={content.studyTour.body} /><section className="px-5 py-16 lg:px-8"><div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-2 lg:grid-cols-3">{content.studyTour.items.map((item)=><article key={item} className="rounded-lg border border-earth-200 bg-white p-6 shadow-soft"><CheckCircle2 className="mb-4 text-gold" size={26} /><h2 className="font-serif text-2xl font-semibold text-forest-900">{item}</h2><p className="mt-3 text-sm leading-6 text-forest-700">{content.studyTour.body}</p></article>)}</div></section><section className="bg-forest-50 px-5 py-20 lg:px-8"><div className="mx-auto max-w-4xl text-center"><h2 className="font-serif text-4xl font-semibold text-forest-900 md:text-5xl">{content.studyTour.noteTitle}</h2><p className="mt-5 text-lg leading-8 text-forest-700">{content.studyTour.noteBody}</p></div></section><CTA locale={locale} /></PageShell>;
}
