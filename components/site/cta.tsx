import Link from "next/link";
import { getSiteContent, Locale, localizedPath } from "@/data/site";

export function CTA({ locale, title, body }: { locale: Locale; title?: string; body?: string }) {
  const content = getSiteContent(locale);
  return <section className="bg-forest-900 px-5 py-16 text-white lg:px-8"><div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 md:flex-row md:items-center"><div><p className="mb-3 text-sm font-semibold uppercase tracking-[0.24em] text-gold">{content.cta.eyebrow}</p><h2 className="max-w-3xl font-serif text-4xl font-semibold leading-tight md:text-5xl">{title ?? content.cta.title}</h2><p className="mt-4 max-w-2xl text-earth-100">{body ?? content.cta.body}</p></div><Link href={localizedPath(locale, "/contact")} className="shrink-0 rounded-full bg-gold px-6 py-3 text-sm font-bold text-forest-900 hover:bg-earth-100">{content.cta.button}</Link></div></section>;
}
