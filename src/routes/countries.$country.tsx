import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { SiteHeader, SiteFooter } from "@/components/site-chrome";
import { COUNTRIES, VISA_TYPES } from "@/lib/immigration-data";
import { ArrowRight, Check, Clock, Coins, MapPin } from "lucide-react";

export const Route = createFileRoute("/countries/$country")({
  loader: ({ params }) => {
    const country = COUNTRIES.find((c) => c.slug === params.country);
    if (!country) throw notFound();
    return { country };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [{ title: "Country not found — Beyond Borders" }, { name: "robots", content: "noindex" }] };
    const c = loaderData.country;
    return {
      meta: [
        { title: `${c.name} Visa Preparation — Beyond Borders` },
        { name: "description", content: `Prepare and organize your ${c.name} visa application with a personalized checklist, timeline and interview prep.` },
        { property: "og:title", content: `${c.name} Visa Preparation — Beyond Borders` },
        { property: "og:description", content: c.tagline },
        { property: "og:image", content: c.image },
      ],
    };
  },
  component: CountryDetail,
  notFoundComponent: () => (
    <div className="min-h-screen grid place-items-center">
      <div className="text-center">
        <h1 className="font-display text-3xl">Country not found</h1>
        <Link to="/countries" className="mt-4 inline-block text-[color:var(--royal)] underline">Browse destinations</Link>
      </div>
    </div>
  ),
});

function CountryDetail() {
  const { country } = Route.useLoaderData();
  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />
      <section className="relative overflow-hidden text-white">
        <div className="absolute inset-0">
          <img src={country.image} alt={country.name} className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-[color:var(--navy)]/70 via-[color:var(--navy)]/60 to-[color:var(--navy)]" />
        </div>
        <div className="relative mx-auto max-w-7xl px-6 pt-20 pb-24">
          <Link to="/countries" className="text-sm text-white/80 hover:text-white">← All destinations</Link>
          <div className="mt-6 flex items-center gap-3">
            <span className="text-4xl">{country.flag}</span>
            <span className="text-sm uppercase tracking-wider text-white/80">Destination</span>
          </div>
          <h1 className="mt-2 font-display text-5xl md:text-6xl font-semibold">{country.name}</h1>
          <p className="mt-3 text-lg text-white/85 max-w-2xl">{country.tagline}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Badge icon={<Clock className="h-4 w-4" />} label={country.processingTime} />
            <Badge icon={<Coins className="h-4 w-4" />} label={country.currency} />
            <Badge icon={<MapPin className="h-4 w-4" />} label="Official portal required" />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 w-full grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <h2 className="font-display text-3xl font-semibold">Highlights for {country.name}</h2>
          <ul className="mt-6 space-y-3">
            {country.highlights.map((h: string) => (
              <li key={h} className="flex items-start gap-3 rounded-xl border border-border bg-card p-4">
                <Check className="h-5 w-5 text-[color:var(--emerald)] mt-0.5" />
                <span>{h}</span>
              </li>
            ))}
          </ul>
          <div className="mt-8 rounded-xl bg-[color:var(--secondary)] border border-border p-6 text-sm text-muted-foreground">
            Beyond Borders is a preparation and organization tool. All applications must be submitted through the
            official government channels of {country.name}. Requirements change — always verify with the official portal.
          </div>
        </div>

        <aside className="rounded-2xl border border-border bg-card shadow-soft p-6 h-fit sticky top-24">
          <p className="text-sm uppercase tracking-wider text-[color:var(--royal)] font-medium">Choose a visa type</p>
          <div className="mt-4 space-y-2">
            {VISA_TYPES.map((v) => (
              <Link
                key={v.slug}
                to="/get-started"
                search={{ country: country.slug, type: v.slug } as never}
                className="flex items-center justify-between rounded-lg border border-border p-3 hover:border-[color:var(--royal)] hover:bg-[color:var(--secondary)]/50 transition-colors group"
              >
                <div className="flex items-center gap-3">
                  <span className="text-xl">{v.icon}</span>
                  <div>
                    <div className="font-medium text-sm">{v.label}</div>
                    <div className="text-xs text-muted-foreground">{v.description}</div>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-[color:var(--royal)] group-hover:translate-x-1 transition-all" />
              </Link>
            ))}
          </div>
          <Link
            to="/get-started"
            className="mt-6 w-full inline-flex justify-center items-center gap-2 rounded-full bg-gradient-brand px-5 py-3 text-sm font-medium text-white shadow-soft hover:shadow-elegant"
          >
            Build my {country.name} pack <ArrowRight className="h-4 w-4" />
          </Link>
        </aside>
      </section>
      <SiteFooter />
    </div>
  );
}

function Badge({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 backdrop-blur px-4 py-1.5 text-sm">
      {icon} {label}
    </span>
  );
}
