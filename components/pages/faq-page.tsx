import { getSiteContent, Locale } from "@/data/site";
import { CTA } from "@/components/site/cta";
import { PageHero } from "@/components/site/page-hero";
import { PageShell } from "@/components/site/page-shell";

export function FAQPage({ locale }: { locale: Locale }) {
  const content = getSiteContent(locale);
  return <PageShell locale={locale}><PageHero eyebrow={content.faqPage.eyebrow} title={content.faqPage.title} /><section className="px-5 py-16 lg:px-8"><div className="mx-auto grid max-w-4xl gap-4">{content.faqs.map((faq)=><article key={faq.question} className="rounded-lg border border-earth-200 bg-white p-6 shadow-soft"><h2 className="text-xl font-semibold text-forest-900">{faq.question}</h2><p className="mt-3 leading-7 text-forest-700">{faq.answer}</p></article>)}</div></section><CTA locale={locale} /></PageShell>;
}
