import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader, SiteFooter } from "@/components/site-chrome";
import { COUNTRIES } from "@/lib/immigration-data";
import { ArrowRight, Clock } from "lucide-react";

export const Route = createFileRoute("/countries")({
  head: () => ({
    meta: [
      { title: "Destinations — Beyond Borders" },
      { name: "description", content: "Browse visa preparation packs for Canada, Germany, Australia, Switzerland, Ireland and New Zealand." },
      { property: "og:title", content: "Destinations — Beyond Borders" },
      { property: "og:description", content: "Browse visa preparation packs for 6 destinations." },
    ],
  }),
  component: CountriesPage,
});

function CountriesPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />
      <section className="mx-auto max-w-7xl px-6 pt-16 pb-8 w-full">
        <p className="text-sm font-medium text-[color:var(--royal)] uppercase tracking-wider">Destinations</p>
        <h1 className="mt-2 font-display text-5xl font-semibold">Choose your destination.</h1>
        <p className="mt-4 text-muted-foreground max-w-2xl">
          Each pack is tailored to the official requirements of the destination country and the visa category you select.
        </p>
      </section>
      <section className="mx-auto max-w-7xl px-6 pb-24 w-full grid gap-6 md:grid-cols-2">
        {COUNTRIES.map((c) => (
          <Link
            key={c.slug}
            to="/countries/$country"
            params={{ country: c.slug }}
            className="group relative overflow-hidden rounded-3xl border border-border bg-card shadow-soft hover:shadow-elegant transition-all"
          >
            <div className="relative h-72 overflow-hidden">
              <img src={c.image} alt={c.name} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-t from-[color:var(--navy)]/90 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <div className="text-3xl">{c.flag}</div>
                <h2 className="font-display text-3xl font-semibold mt-1">{c.name}</h2>
                <p className="text-white/85 mt-1">{c.tagline}</p>
              </div>
            </div>
            <div className="p-6 flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Clock className="h-4 w-4" /> {c.processingTime}
              </div>
              <span className="inline-flex items-center gap-1 text-sm font-medium text-[color:var(--royal)]">
                Open pack <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </Link>
        ))}
      </section>
      <SiteFooter />
    </div>
  );
}
