import Link from "next/link";
import { Locale, localizedPath, navItems } from "@/data/site";

export function Footer({ locale }: { locale: Locale }) {
  return (
    <footer className="bg-forest-900 text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 md:grid-cols-[1.2fr_1fr_1fr] lg:px-8">
        <div><p className="font-serif text-3xl font-semibold">Evergreen Life Learning</p><p className="mt-4 max-w-sm text-sm leading-6 text-earth-100">Outdoor adventures, leadership programs and life skills experiences helping young people grow with confidence.</p></div>
        <div><p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-gold">Explore</p><div className="grid gap-2">{navItems.slice(1).map((item) => <Link key={item.href} href={localizedPath(locale, item.href)} className="text-sm text-earth-100 hover:text-white">{item.label}</Link>)}</div></div>
        <div><p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-gold">Contact</p><p className="text-sm leading-6 text-earth-100">Sydney, Australia<br />hello@evergreenlearning.edu.au<br />+61 2 0000 0000</p></div>
      </div>
      <div className="border-t border-white/10 px-5 py-5 text-center text-xs text-earth-100">© 2026 Evergreen Life Learning. Static Phase 1 website.</div>
    </footer>
  );
}
