import Link from "next/link";
import { getSiteContent, Locale, localizedPath } from "@/data/site";

export function Footer({ locale }: { locale: Locale }) {
  const content = getSiteContent(locale);
  return (
    <footer className="bg-forest-900 text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 md:grid-cols-[1.2fr_1fr_1fr] lg:px-8">
        <div><p className="font-serif text-3xl font-semibold">{content.brand.primary} {content.brand.secondary}</p><p className="mt-4 max-w-sm text-sm leading-6 text-earth-100">{content.footer.body}</p></div>
        <div><p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-gold">{content.footer.explore}</p><div className="grid gap-2">{content.nav.slice(1).map((item) => <Link key={item.href} href={localizedPath(locale, item.href)} className="text-sm text-earth-100 hover:text-white">{item.label}</Link>)}</div></div>
        <div><p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-gold">{content.footer.contact}</p><p className="text-sm leading-6 text-earth-100">{content.footer.location}<br />hello@evergreenlearning.edu.au<br />+61 2 0000 0000</p></div>
      </div>
      <div className="border-t border-white/10 px-5 py-5 text-center text-xs text-earth-100">© 2026 {content.brand.primary} {content.brand.secondary}. Phase 1 static website.</div>
    </footer>
  );
}
