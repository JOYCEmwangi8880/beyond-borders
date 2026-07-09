import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader, SiteFooter } from "@/components/site-chrome";
import { Check, X, Sparkles, Zap, Crown, Shield } from "lucide-react";

export const Route = createFileRoute("/pricing")({
  head: () => ({
    meta: [
      { title: "Pricing — Beyond Borders" },
      { name: "description", content: "Free forever plan plus premium weekly and monthly plans for personalized visa preparation, expert templates, and priority support." },
      { property: "og:title", content: "Pricing — Beyond Borders" },
      { property: "og:description", content: "Free forever + premium weekly and monthly plans." },
    ],
  }),
  component: Pricing,
});

const plans = [
  {
    id: "free",
    name: "Free",
    price: "$0",
    period: "forever",
    icon: Shield,
    accent: "border-border",
    button: "bg-[color:var(--secondary)] text-[color:var(--navy)] hover:bg-[color:var(--secondary)]/80",
    cta: "Start free",
    features: [
      { t: "Browse all 6 destinations", ok: true },
      { t: "View basic visa requirements", ok: true },
      { t: "Sample interview questions", ok: true },
      { t: "Personalized checklist", ok: false },
      { t: "Progress tracker & timeline", ok: false },
      { t: "Downloadable document pack", ok: false },
      { t: "Expert-written cover letter templates", ok: false },
      { t: "Priority support", ok: false },
    ],
  },
  {
    id: "weekly",
    name: "Premium Weekly",
    price: "$95",
    period: "per week",
    icon: Zap,
    accent: "border-[color:var(--royal)] shadow-elegant relative",
    button: "bg-gradient-brand text-white hover:opacity-95",
    cta: "Get Premium Weekly",
    highlight: "Best for urgent applications",
    features: [
      { t: "Everything in Free", ok: true },
      { t: "Personalized checklist & tracker", ok: true },
      { t: "Full country-specific timeline", ok: true },
      { t: "Downloadable document pack (PDF)", ok: true },
      { t: "50+ interview practice questions", ok: true },
      { t: "Cover letter & SOP templates", ok: true },
      { t: "Appointment & deadline reminders", ok: true },
      { t: "Priority support", ok: false },
    ],
  },
  {
    id: "monthly",
    name: "Premium Monthly",
    price: "$245",
    period: "per month",
    icon: Crown,
    accent: "border-border",
    button: "bg-[color:var(--navy)] text-white hover:bg-[color:var(--navy)]/90",
    cta: "Get Premium Monthly",
    highlight: "Best value — save 35%",
    features: [
      { t: "Everything in Weekly", ok: true },
      { t: "Unlimited destination switching", ok: true },
      { t: "1:1 document review session", ok: true },
      { t: "Visa refusal recovery playbook", ok: true },
      { t: "Family & dependent add-ons", ok: true },
      { t: "Embassy appointment tracker", ok: true },
      { t: "SMS + email reminders", ok: true },
      { t: "Priority 24h support", ok: true },
    ],
  },
];

function Pricing() {
  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />
      <section className="mx-auto max-w-7xl px-6 pt-20 pb-16 w-full text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-border bg-[color:var(--secondary)] px-3 py-1 text-xs">
          <Sparkles className="h-3.5 w-3.5 text-[color:var(--royal)]" /> Simple, honest pricing
        </span>
        <h1 className="mt-6 font-display text-5xl md:text-6xl font-semibold">Invest in a stress-free application.</h1>
        <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
          Applicants spend thousands on flights, tuition, and consultants. Our premium plans cost a fraction of that —
          and pay for themselves with a single avoided mistake.
        </p>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-16 w-full grid gap-6 md:grid-cols-3">
        {plans.map((p) => {
          const Icon = p.icon;
          return (
            <div key={p.name} className={`relative rounded-3xl border ${p.accent} bg-card p-8 flex flex-col`}>
              {p.name === "Premium Weekly" && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-brand text-white text-xs px-3 py-1 font-medium">
                  Most popular
                </span>
              )}
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[color:var(--secondary)] text-[color:var(--royal)]">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="font-display text-2xl font-semibold">{p.name}</h3>
              </div>
              <div className="mt-5 flex items-baseline gap-1">
                <span className="font-display text-5xl font-semibold">{p.price}</span>
                <span className="text-sm text-muted-foreground">/{p.period}</span>
              </div>
              {p.highlight && <p className="mt-2 text-sm text-[color:var(--royal)] font-medium">{p.highlight}</p>}
              <ul className="mt-6 space-y-3 flex-1">
                {p.features.map((f) => (
                  <li key={f.t} className="flex items-start gap-2 text-sm">
                    {f.ok ? (
                      <Check className="h-5 w-5 text-[color:var(--emerald)] shrink-0" />
                    ) : (
                      <X className="h-5 w-5 text-muted-foreground/50 shrink-0" />
                    )}
                    <span className={f.ok ? "" : "text-muted-foreground"}>{f.t}</span>
                  </li>
                ))}
              </ul>
              {p.id === "free" ? (
                <Link
                  to="/get-started"
                  className={`mt-8 w-full inline-flex justify-center rounded-full px-5 py-3 text-sm font-medium transition-colors ${p.button}`}
                >
                  {p.cta}
                </Link>
              ) : (
                <Link
                  to="/checkout"
                  search={{ plan: p.id as "weekly" | "monthly" }}
                  className={`mt-8 w-full inline-flex justify-center rounded-full px-5 py-3 text-sm font-medium transition-colors ${p.button}`}
                >
                  {p.cta}
                </Link>
              )}
            </div>
          );
        })}
      </section>

      <section className="mx-auto max-w-5xl px-6 pb-16 w-full">
        <div className="rounded-3xl border border-border bg-card p-8 md:p-10">
          <h2 className="font-display text-3xl font-semibold text-center">What premium unlocks</h2>
          <p className="text-center text-muted-foreground mt-2 max-w-2xl mx-auto">
            Real, tangible features that shave weeks off preparation and give reviewers exactly what they expect.
          </p>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {[
              { t: "AI cover letter generator", d: "Country- and visa-specific letters ready in 60 seconds." },
              { t: "Refusal-proof checklist", d: "Every document reviewers ask for, ordered by priority." },
              { t: "Interview simulator", d: "Practice 50+ real consulate questions with model answers." },
              { t: "Document scanner & namer", d: "Auto-formats scans to the exact filename each portal wants." },
              { t: "Deadline autopilot", d: "SMS + email nudges so you never miss biometrics or interviews." },
              { t: "1:1 human review", d: "A trained reviewer sanity-checks your pack before submission." },
            ].map((f) => (
              <div key={f.t} className="rounded-2xl border border-border p-5 bg-background">
                <div className="font-display font-semibold">{f.t}</div>
                <div className="text-sm text-muted-foreground mt-1">{f.d}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 pb-24 w-full">
        <div className="rounded-2xl border border-border bg-[color:var(--secondary)] p-6 text-sm text-muted-foreground">
          <strong className="text-foreground">30-day money-back guarantee.</strong> If Beyond Borders doesn't save you
          time or headaches on your application, email us within 30 days for a full refund — no questions asked.
          Cancel anytime from your dashboard.
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
