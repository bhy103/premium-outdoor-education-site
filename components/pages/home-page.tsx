import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { getSiteContent, Locale, localizedPath } from "@/data/site";
import { ProgramCard, ValueCard } from "@/components/site/cards";
import { CTA } from "@/components/site/cta";
import { PageShell } from "@/components/site/page-shell";
import { SectionTitle } from "@/components/site/section-title";

export function HomePage({ locale }: { locale: Locale }) {
  const content = getSiteContent(locale);
  return (
    <PageShell locale={locale}>
      <section className="hero-photo min-h-[calc(100vh-77px)] px-5 py-24 text-white lg:px-8">
        <div className="mx-auto flex min-h-[62vh] max-w-7xl items-center"><div className="max-w-3xl"><p className="mb-5 text-sm font-semibold uppercase tracking-[0.28em] text-gold">{content.home.heroEyebrow}</p><h1 className="font-serif text-5xl font-semibold leading-none md:text-7xl">{content.home.heroTitle}</h1><p className="mt-6 max-w-2xl text-lg leading-8 text-earth-100 md:text-xl">{content.home.heroBody}</p><div className="mt-9 flex flex-col gap-3 sm:flex-row"><Link href={localizedPath(locale, "/programs")} className="inline-flex items-center justify-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-bold text-forest-900 hover:bg-earth-100">{content.home.primaryCta} <ArrowRight size={18} /></Link><Link href={localizedPath(locale, "/camps")} className="inline-flex items-center justify-center rounded-full border border-white/70 px-6 py-3 text-sm font-bold text-white hover:bg-white hover:text-forest-900">{content.home.secondaryCta}</Link></div></div></div>
      </section>
      <section className="px-5 py-20 lg:px-8"><div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.9fr_1.1fr]"><SectionTitle eyebrow={locale === "zh" ? "使命" : "Mission"} title={content.home.missionTitle} body={content.home.missionBody} /><div className="grid gap-4 sm:grid-cols-2">{content.home.focus.map((item) => <div key={item} className="flex items-center gap-3 rounded-lg bg-white p-4 shadow-soft"><CheckCircle2 className="shrink-0 text-gold" size={22} /><span className="font-medium text-forest-900">{item}</span></div>)}</div></div></section>
      <section className="bg-white px-5 py-20 lg:px-8"><div className="mx-auto max-w-7xl"><SectionTitle eyebrow={locale === "zh" ? "项目" : "Programs"} title={content.home.programsTitle} body={content.home.programsBody} /><div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">{content.programPreviews.map((program) => <ProgramCard key={program.title} {...program} />)}</div></div></section>
      <section className="px-5 py-20 lg:px-8"><div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr]"><SectionTitle eyebrow={locale === "zh" ? "为什么选择我们" : "Why choose us"} title={content.home.whyTitle} body={content.home.whyBody} /><div className="grid gap-8 sm:grid-cols-2">{content.whyChoose.map((item) => <ValueCard key={item.title} {...item} />)}</div></div></section>
      <section className="bg-forest-50 px-5 py-20 lg:px-8"><div className="mx-auto max-w-6xl"><SectionTitle align="center" eyebrow={locale === "zh" ? "成长路径" : "Growth journey"} title={content.home.journeyTitle} /><div className="mt-12 grid gap-3 md:grid-cols-5">{content.home.journey.map((step, index) => <div key={step} className="rounded-lg border border-earth-200 bg-white p-6 text-center shadow-soft"><p className="text-sm font-semibold text-gold">0{index + 1}</p><p className="mt-2 font-serif text-3xl font-semibold text-forest-900">{step}</p></div>)}</div></div></section>
      <section className="bg-white px-5 py-20 lg:px-8"><div className="mx-auto max-w-7xl"><SectionTitle eyebrow={locale === "zh" ? "家长反馈" : "Testimonials"} title={content.home.testimonialsTitle} /><div className="mt-10 grid gap-5 md:grid-cols-3">{content.testimonials.map((item) => <figure key={item.name} className="rounded-lg border border-earth-200 bg-earth-50 p-6"><blockquote className="text-lg leading-8 text-forest-900">&quot;{item.quote}&quot;</blockquote><figcaption className="mt-5 text-sm font-semibold text-earth-700">{item.name}</figcaption></figure>)}</div></div></section>
      <CTA locale={locale} />
    </PageShell>
  );
}
