import { Footer } from "./footer";
import { Navbar } from "./navbar";
import { Locale } from "@/data/site";

export function PageShell({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  return <><Navbar locale={locale} /><main>{children}</main><Footer locale={locale} /></>;
}
