import Link from "next/link";
import { Locale } from "@/data/site";

export function LanguageSwitcher({ locale }: { locale: Locale }) {
  return (
    <div className="flex items-center gap-2 text-sm font-semibold text-forest-900" aria-label="Language switcher">
      <Link className={locale === "en" ? "text-gold" : "hover:text-earth-700"} href="/">EN</Link>
      <span className="text-earth-500">|</span>
      <Link className={locale === "zh" ? "text-gold" : "hover:text-earth-700"} href="/zh">中文</Link>
    </div>
  );
}
