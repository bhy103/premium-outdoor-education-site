"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { getSiteContent, Locale, localizedPath } from "@/data/site";
import { LanguageSwitcher } from "./language-switcher";

export function Navbar({ locale }: { locale: Locale }) {
  const [open, setOpen] = useState(false);
  const content = getSiteContent(locale);
  return (
    <header className="sticky top-0 z-50 border-b border-earth-200/70 bg-earth-50/90 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8" aria-label="Main navigation">
        <Link href={localizedPath(locale, "/")} className="flex items-center gap-3" aria-label="Evergreen Life Learning home">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-forest-900 text-sm font-semibold text-gold">{content.brand.initials}</span>
          <span className="leading-tight"><span className="block font-serif text-2xl font-semibold text-forest-900">{content.brand.primary}</span><span className="block text-xs uppercase tracking-[0.24em] text-earth-700">{content.brand.secondary}</span></span>
        </Link>
        <div className="hidden items-center gap-7 lg:flex">{content.nav.map((item) => <Link key={item.href} href={localizedPath(locale, item.href)} className="text-sm font-medium text-forest-900 hover:text-earth-700">{item.label}</Link>)}</div>
        <div className="hidden items-center gap-4 lg:flex"><LanguageSwitcher locale={locale} /><button type="button" title={content.labels.comingSoon} className="rounded-full border border-forest-700 px-5 py-2 text-sm font-semibold text-forest-900 hover:bg-forest-900 hover:text-white">{content.labels.parentLogin}</button></div>
        <button className="rounded-full border border-earth-200 p-2 text-forest-900 lg:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle menu">{open ? <X size={22} /> : <Menu size={22} />}</button>
      </nav>
      {open && <div className="border-t border-earth-200 bg-earth-50 px-5 py-5 lg:hidden"><div className="flex flex-col gap-4">{content.nav.map((item) => <Link key={item.href} href={localizedPath(locale, item.href)} onClick={() => setOpen(false)} className="text-base font-medium text-forest-900">{item.label}</Link>)}<div className="flex items-center justify-between border-t border-earth-200 pt-4"><LanguageSwitcher locale={locale} /><button type="button" title={content.labels.comingSoon} className="rounded-full bg-forest-900 px-4 py-2 text-sm font-semibold text-white">{content.labels.parentLogin}</button></div></div></div>}
    </header>
  );
}
