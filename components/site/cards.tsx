import { LucideIcon } from "lucide-react";

export function ProgramCard({ title, description, icon: Icon }: { title: string; description: string; icon: LucideIcon }) {
  return <article className="rounded-lg border border-earth-200 bg-white p-6 shadow-soft"><Icon className="mb-5 text-gold" size={30} aria-hidden="true" /><h3 className="font-serif text-2xl font-semibold text-forest-900">{title}</h3><p className="mt-3 text-sm leading-6 text-forest-700">{description}</p></article>;
}

export function ValueCard({ title, description, icon: Icon }: { title: string; description: string; icon: LucideIcon }) {
  return <article className="border-l border-gold/50 bg-earth-50 py-2 pl-5"><Icon className="mb-3 text-forest-700" size={24} aria-hidden="true" /><h3 className="text-lg font-semibold text-forest-900">{title}</h3><p className="mt-2 text-sm leading-6 text-forest-700">{description}</p></article>;
}
