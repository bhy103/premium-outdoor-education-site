import { CheckCircle2 } from "lucide-react";
import { Locale, studyTourItems } from "@/data/site";
import { CTA } from "@/components/site/cta";
import { PageHero } from "@/components/site/page-hero";
import { PageShell } from "@/components/site/page-shell";

export function StudyTourPage({ locale }: { locale: Locale }) {
  return <PageShell locale={locale}><PageHero eyebrow="Study tour" title="Australian learning experiences for students and school groups" body="A premium program pathway for international students, local students and school groups seeking education, culture, outdoor learning and leadership development." /><section className="px-5 py-16 lg:px-8"><div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-2 lg:grid-cols-3">{studyTourItems.map((item)=><article key={item} className="rounded-lg border border-earth-200 bg-white p-6 shadow-soft"><CheckCircle2 className="mb-4 text-gold" size={26} /><h2 className="font-serif text-2xl font-semibold text-forest-900">{item}</h2><p className="mt-3 text-sm leading-6 text-forest-700">Customisable experiences supported by mentors, school partnerships and carefully planned student care.</p></article>)}</div></section><section className="bg-forest-50 px-5 py-20 lg:px-8"><div className="mx-auto max-w-4xl text-center"><h2 className="font-serif text-4xl font-semibold text-forest-900 md:text-5xl">Designed for cultural confidence and personal growth</h2><p className="mt-5 text-lg leading-8 text-forest-700">Students learn in an English-rich environment, experience Australian school life and build independence through guided outdoor and leadership activities.</p></div></section><CTA locale={locale} /></PageShell>;
}
