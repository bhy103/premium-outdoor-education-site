import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Locale, localizedPath, programPreviews, testimonials, whyChoose } from "@/data/site";
import { ProgramCard, ValueCard } from "@/components/site/cards";
import { CTA } from "@/components/site/cta";
import { PageShell } from "@/components/site/page-shell";
import { SectionTitle } from "@/components/site/section-title";

export function HomePage({ locale }: { locale: Locale }) {
  const journey = ["Explore", "Challenge", "Learn", "Grow", "Lead"];
  return (
    <PageShell locale={locale}>
      <section className="hero-photo min-h-[calc(100vh-77px)] px-5 py-24 text-white lg:px-8">
        <div className="mx-auto flex min-h-[62vh] max-w-7xl items-center">
          <div className="max-w-3xl">
            <p className="mb-5 text-sm font-semibold uppercase tracking-[0.28em] text-gold">Premium outdoor education</p>
            <h1 className="font-serif text-5xl font-semibold leading-none md:text-7xl">Building Skills for Life Beyond the Classroom</h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-earth-100 md:text-xl">Outdoor adventures, leadership programs and life skills experiences helping young people grow with confidence.</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link href={localizedPath(locale, "/programs")} className="inline-flex items-center justify-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-bold text-forest-900 hover:bg-earth-100">Explore Programs <ArrowRight size={18} /></Link>
              <Link href={localizedPath(locale, "/camps")} className="inline-flex items-center justify-center rounded-full border border-white/70 px-6 py-3 text-sm font-bold text-white hover:bg-white hover:text-forest-900">Join a Camp</Link>
            </div>
          </div>
        </div>
      </section>
      <section className="px-5 py-20 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <SectionTitle eyebrow="Our mission" title="Today's children need more than academic success." body="We create guided experiences where young people practise independence, emotional intelligence, teamwork and responsibility in real-world settings." />
          <div className="grid gap-4 sm:grid-cols-2">
            {["Character development", "Practical life skills", "Emotional intelligence", "Teamwork", "Leadership", "Independence"].map((item) => <div key={item} className="flex items-center gap-3 rounded-lg bg-white p-4 shadow-soft"><CheckCircle2 className="text-gold" size={22} /><span className="font-medium text-forest-900">{item}</span></div>)}
          </div>
        </div>
      </section>
      <section className="bg-white px-5 py-20 lg:px-8">
        <div className="mx-auto max-w-7xl"><SectionTitle eyebrow="Programs" title="Purposeful experiences for capable young people" body="Each program is designed to feel adventurous, safe and meaningful, with growth outcomes built into every activity." /><div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">{programPreviews.map((program) => <ProgramCard key={program.title} {...program} />)}</div></div>
      </section>
      <section className="px-5 py-20 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr]"><SectionTitle eyebrow="Why choose us" title="A calm, premium environment for real growth" body="We combine the warmth of mentoring with the standards families expect from serious education programs." /><div className="grid gap-8 sm:grid-cols-2">{whyChoose.map((item) => <ValueCard key={item.title} {...item} />)}</div></div>
      </section>
      <section className="bg-forest-50 px-5 py-20 lg:px-8">
        <div className="mx-auto max-w-6xl"><SectionTitle align="center" eyebrow="Student growth journey" title="From curiosity to leadership" /><div className="mt-12 grid gap-3 md:grid-cols-5">{journey.map((step, index) => <div key={step} className="rounded-lg border border-earth-200 bg-white p-6 text-center shadow-soft"><p className="text-sm font-semibold text-gold">0{index + 1}</p><p className="mt-2 font-serif text-3xl font-semibold text-forest-900">{step}</p></div>)}</div></div>
      </section>
      <section className="bg-white px-5 py-20 lg:px-8">
        <div className="mx-auto max-w-7xl"><SectionTitle eyebrow="Parent reflections" title="Growth families can see at home" /><div className="mt-10 grid gap-5 md:grid-cols-3">{testimonials.map((item) => <figure key={item.name} className="rounded-lg border border-earth-200 bg-earth-50 p-6"><blockquote className="text-lg leading-8 text-forest-900">&quot;{item.quote}&quot;</blockquote><figcaption className="mt-5 text-sm font-semibold text-earth-700">{item.name}</figcaption></figure>)}</div></div>
      </section>
      <CTA locale={locale} />
    </PageShell>
  );
}
