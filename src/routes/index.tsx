import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, Clock, FileText, Shield, Sparkles, Bell, BookOpen, Users, Star } from "lucide-react";
import { SiteHeader, SiteFooter } from "@/components/site-chrome";
import { COUNTRIES, VISA_TYPES } from "@/lib/immigration-data";

export const Route = createFileRoute("/")({
  component: Landing,
});

function Landing() {
  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />

      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-hero text-white">
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=2000&q=80')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[color:var(--navy)]/60" />
        <div className="relative mx-auto max-w-7xl px-6 pt-24 pb-32">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs backdrop-blur">
              <Sparkles className="h-3.5 w-3.5" /> Preparation & Organization Tool — Not a Visa Issuer
            </span>
            <h1 className="mt-6 font-display text-5xl md:text-7xl font-semibold leading-[1.05] text-balance">
              Your calm, organized path to a stronger visa application.
            </h1>
            <p className="mt-6 text-lg md:text-xl text-white/85 max-w-2xl leading-relaxed">
              Beyond Borders helps you prepare and organize visa applications for Canada, Germany, Australia,
              Switzerland, Ireland and New Zealand — with personalized checklists, timelines, document organizers
              and interview prep.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/get-started"
                className="inline-flex items-center gap-2 rounded-full bg-white text-[color:var(--navy)] px-7 py-3.5 font-medium shadow-elegant hover:translate-y-[-1px] transition-transform"
              >
                Start free preparation <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/countries"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-7 py-3.5 font-medium hover:bg-white/10"
              >
                Browse countries
              </Link>
            </div>
            <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm text-white/80">
              <span className="inline-flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-[color:var(--emerald)]" /> 6 destinations</span>
              <span className="inline-flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-[color:var(--emerald)]" /> 4 visa categories</span>
              <span className="inline-flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-[color:var(--emerald)]" /> No submission on your behalf</span>
            </div>
          </div>
        </div>
      </section>

      {/* COUNTRIES */}
      <section className="py-24 mx-auto max-w-7xl px-6 w-full">
        <div className="flex items-end justify-between gap-6 flex-wrap mb-10">
          <div>
            <p className="text-sm font-medium text-[color:var(--royal)] uppercase tracking-wider">Destinations</p>
            <h2 className="mt-2 font-display text-4xl md:text-5xl font-semibold">Six countries. One clear plan.</h2>
          </div>
          <Link to="/countries" className="text-sm font-medium text-[color:var(--navy)] hover:underline inline-flex items-center gap-1">
            View all <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {COUNTRIES.map((c) => (
            <Link
              key={c.slug}
              to="/countries/$country"
              params={{ country: c.slug }}
              className="group relative overflow-hidden rounded-2xl bg-card border border-border shadow-soft hover:shadow-elegant transition-all"
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={c.image}
                  alt={c.name}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[color:var(--navy)]/90 via-[color:var(--navy)]/20 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between text-white">
                  <div>
                    <div className="text-2xl">{c.flag}</div>
                    <h3 className="font-display text-2xl font-semibold">{c.name}</h3>
                  </div>
                  <span className="text-xs rounded-full bg-white/15 backdrop-blur px-3 py-1 border border-white/20">
                    {c.processingTime}
                  </span>
                </div>
              </div>
              <div className="p-5">
                <p className="text-sm text-muted-foreground">{c.tagline}</p>
                <div className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-[color:var(--royal)]">
                  Prepare {c.name} pack <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* VISA TYPES */}
      <section className="py-24 bg-[color:var(--secondary)]">
        <div className="mx-auto max-w-7xl px-6">
          <p className="text-sm font-medium text-[color:var(--royal)] uppercase tracking-wider">Categories</p>
          <h2 className="mt-2 font-display text-4xl md:text-5xl font-semibold max-w-2xl">Built for every kind of applicant.</h2>
          <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4">
            {VISA_TYPES.map((v) => (
              <div key={v.slug} className="rounded-2xl bg-card border border-border p-6 hover:shadow-soft transition-shadow">
                <div className="text-3xl">{v.icon}</div>
                <h3 className="mt-4 font-display text-xl font-semibold">{v.label}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{v.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="py-24 mx-auto max-w-7xl px-6 w-full">
        <div className="text-center max-w-3xl mx-auto">
          <p className="text-sm font-medium text-[color:var(--royal)] uppercase tracking-wider">What you get</p>
          <h2 className="mt-2 font-display text-4xl md:text-5xl font-semibold">Everything you need. Nothing that gets in the way.</h2>
          <p className="mt-4 text-muted-foreground">
            A dashboard that adapts to your destination and visa type, keeping every document, deadline and answer in one place.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[
            { icon: FileText, title: "Personalized checklist", desc: "Every document you need, tailored to your country and visa type." },
            { icon: Clock, title: "Application timeline", desc: "Week-by-week roadmap from research to submission." },
            { icon: CheckCircle2, title: "Progress tracker", desc: "See how ready you really are at any moment." },
            { icon: Bell, title: "Appointment reminders", desc: "Never miss biometrics, interviews or deadlines." },
            { icon: BookOpen, title: "Interview prep", desc: "The most common questions and how to answer them well." },
            { icon: Shield, title: "Printable pack", desc: "Downloadable, print-ready document organizer." },
          ].map((f) => (
            <div key={f.title} className="rounded-2xl bg-card border border-border p-7 hover:shadow-soft transition-shadow">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-brand text-white">
                <f.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-5 font-display text-xl font-semibold">{f.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* PRICING TEASER */}
      <section className="py-24 bg-gradient-nature text-white">
        <div className="mx-auto max-w-7xl px-6 grid gap-10 lg:grid-cols-2 items-center">
          <div>
            <p className="text-sm uppercase tracking-wider text-white/80">Pricing</p>
            <h2 className="mt-2 font-display text-4xl md:text-5xl font-semibold">Start free. Upgrade when you're ready to submit.</h2>
            <p className="mt-4 text-white/85 max-w-lg">
              Browse every country and read the basics free, forever. Premium unlocks personalization, tracking,
              downloadable packs and reminders.
            </p>
            <div className="mt-8 flex gap-3">
              <Link to="/pricing" className="inline-flex items-center gap-2 rounded-full bg-white text-[color:var(--forest)] px-6 py-3 font-medium hover:translate-y-[-1px] transition-transform">
                See plans <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/get-started" className="inline-flex items-center rounded-full border border-white/25 bg-white/5 px-6 py-3 font-medium hover:bg-white/10">
                Try free
              </Link>
            </div>
          </div>
          <div className="rounded-3xl bg-white/10 backdrop-blur border border-white/20 p-8">
            <div className="grid grid-cols-3 gap-4 text-center">
              <Stat n="6" l="Countries" />
              <Stat n="4" l="Visa types" />
              <Stat n="30+" l="Checklist items" />
              <Stat n="5" l="Timeline phases" />
              <Stat n="10+" l="Interview Qs" />
              <Stat n="24/7" l="Access" />
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24 mx-auto max-w-7xl px-6 w-full">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-sm font-medium text-[color:var(--royal)] uppercase tracking-wider">Trusted by applicants</p>
          <h2 className="mt-2 font-display text-4xl md:text-5xl font-semibold">A calmer way to prepare.</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {[
            { n: "Amara O.", r: "Student visa · Germany", q: "The checklist alone saved me two weeks. I walked into my appointment with a printed pack and nothing missing." },
            { n: "Nikhil R.", r: "Work visa · Canada", q: "Timeline view kept me sane. I knew exactly what to do each week from the day I started." },
            { n: "Sofía G.", r: "Tourist visa · Ireland", q: "The interview tips felt like a friend prepping me. Approved on the first try." },
          ].map((t) => (
            <div key={t.n} className="rounded-2xl bg-card border border-border p-7 shadow-soft">
              <div className="flex gap-0.5 text-[color:var(--emerald)]">
                {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
              </div>
              <p className="mt-4 text-foreground leading-relaxed">"{t.q}"</p>
              <div className="mt-6 flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-gradient-brand text-white grid place-items-center font-medium">{t.n.charAt(0)}</div>
                <div>
                  <div className="text-sm font-medium">{t.n}</div>
                  <div className="text-xs text-muted-foreground">{t.r}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* DISCLAIMER */}
      <section className="pb-24 mx-auto max-w-7xl px-6 w-full">
        <div className="rounded-2xl border border-border bg-[color:var(--secondary)] p-8 flex gap-4">
          <Shield className="h-6 w-6 text-[color:var(--navy)] shrink-0 mt-0.5" />
          <div>
            <h3 className="font-display text-xl font-semibold">Preparation & organization only</h3>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed max-w-3xl">
              Beyond Borders is an independent preparation tool. We do not issue visas, guarantee outcomes, or
              submit applications on your behalf. All applications must be filed through the official government
              channels of the destination country. Requirements can change — always cross-check with the official portal.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="pb-32 mx-auto max-w-7xl px-6 w-full">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-hero text-white p-12 md:p-16">
          <div className="max-w-2xl relative z-10">
            <Users className="h-10 w-10 text-[color:var(--emerald)]" />
            <h2 className="mt-6 font-display text-4xl md:text-5xl font-semibold">Ready to prepare with confidence?</h2>
            <p className="mt-4 text-white/85">Pick your destination and visa type. We'll do the rest of the organizing.</p>
            <Link to="/get-started" className="mt-8 inline-flex items-center gap-2 rounded-full bg-white text-[color:var(--navy)] px-7 py-3.5 font-medium hover:translate-y-[-1px] transition-transform">
              Start free <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}

function Stat({ n, l }: { n: string; l: string }) {
  return (
    <div>
      <div className="font-display text-3xl font-semibold">{n}</div>
      <div className="text-xs uppercase tracking-wider text-white/70 mt-1">{l}</div>
    </div>
  );
}
