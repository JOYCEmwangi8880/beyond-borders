import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { SiteHeader, SiteFooter } from "@/components/site-chrome";
import {
  BASE_CHECKLIST,
  COUNTRIES,
  INTERVIEW_TIPS,
  TIMELINE_STEPS,
  VISA_SPECIFIC,
  VISA_TYPES,
} from "@/lib/immigration-data";
import { useChecklistState, useSelection } from "@/lib/selection-store";
import {
  ArrowRight,
  Bell,
  Calendar,
  Check,
  Download,
  FileText,
  Lock,
  MessageCircleQuestion,
  Printer,
  Sparkles,
  Target,
} from "lucide-react";

export const Route = createFileRoute("/dashboard")({
  head: () => ({
    meta: [
      { title: "Your Dashboard — Beyond Borders" },
      { name: "description", content: "Your personalized visa preparation dashboard: checklist, timeline, progress tracker and interview prep." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Dashboard,
});

function Dashboard() {
  const [selection] = useSelection();
  const { checked, toggle } = useChecklistState();
  const [premium, setPremium] = useState(false);

  const country = useMemo(
    () => COUNTRIES.find((c) => c.slug === selection?.countrySlug),
    [selection],
  );
  const visa = useMemo(
    () => VISA_TYPES.find((v) => v.slug === selection?.visaType),
    [selection],
  );

  if (!selection || !country || !visa) {
    return (
      <div className="min-h-screen flex flex-col">
        <SiteHeader />
        <section className="flex-1 grid place-items-center px-6 py-24">
          <div className="max-w-md text-center">
            <Target className="h-12 w-12 text-[color:var(--royal)] mx-auto" />
            <h1 className="mt-6 font-display text-3xl font-semibold">No pack yet.</h1>
            <p className="mt-3 text-muted-foreground">Pick your destination and visa type to unlock your personalized dashboard.</p>
            <Link
              to="/get-started"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-brand px-6 py-3 text-white font-medium shadow-soft hover:shadow-elegant"
            >
              Get started <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
        <SiteFooter />
      </div>
    );
  }

  const checklist = [...BASE_CHECKLIST, ...VISA_SPECIFIC[selection.visaType]];
  const total = checklist.length;
  const done = checklist.filter((i) => checked[i.id]).length;
  const percent = Math.round((done / total) * 100);

  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />

      {/* Header */}
      <section className="relative overflow-hidden text-white">
        <img src={country.image} alt="" className="absolute inset-0 h-full w-full object-cover opacity-40" />
        <div className="absolute inset-0 bg-gradient-hero opacity-90" />
        <div className="relative mx-auto max-w-7xl px-6 pt-14 pb-16">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="text-sm uppercase tracking-wider text-white/80">Your preparation pack</p>
              <h1 className="mt-2 font-display text-4xl md:text-5xl font-semibold">
                <span className="text-3xl mr-2">{country.flag}</span>
                {country.name} · {visa.label}
              </h1>
              {selection.travelDate && (
                <p className="mt-2 text-white/85 text-sm inline-flex items-center gap-2">
                  <Calendar className="h-4 w-4" /> Travel around {new Date(selection.travelDate).toLocaleDateString(undefined, { dateStyle: "long" })}
                </p>
              )}
            </div>
            <Link
              to="/get-started"
              className="rounded-full border border-white/25 bg-white/10 backdrop-blur px-4 py-2 text-sm hover:bg-white/20"
            >
              Change selection
            </Link>
          </div>

          {/* Progress */}
          <div className="mt-8 rounded-2xl bg-white/10 backdrop-blur border border-white/20 p-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-sm text-white/80">Application readiness</p>
                <p className="mt-1 font-display text-3xl font-semibold">{percent}% ready</p>
              </div>
              <div className="text-right text-sm text-white/80">
                {done} of {total} documents prepared
              </div>
            </div>
            <div className="mt-4 h-3 rounded-full bg-white/15 overflow-hidden">
              <div
                className="h-full bg-gradient-nature transition-all"
                style={{ width: `${percent}%` }}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-12 w-full grid lg:grid-cols-3 gap-10">
        {/* Left / checklist */}
        <div className="lg:col-span-2 space-y-10">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display text-2xl font-semibold flex items-center gap-2">
                <FileText className="h-5 w-5 text-[color:var(--royal)]" /> Personalized document checklist
              </h2>
              <button
                onClick={() => setPremium(!premium)}
                className="text-xs rounded-full border border-border px-3 py-1 hover:bg-muted"
                title="Toggle premium preview"
              >
                {premium ? "Preview: Premium ✓" : "Preview premium"}
              </button>
            </div>

            <div className="space-y-2">
              {(["identity", "financial", "purpose", "supporting"] as const).map((cat) => {
                const items = checklist.filter((i) => i.category === cat);
                if (!items.length) return null;
                return (
                  <div key={cat} className="rounded-2xl border border-border bg-card overflow-hidden">
                    <div className="px-5 py-3 bg-[color:var(--secondary)] text-xs uppercase tracking-wider font-medium text-[color:var(--navy)]">
                      {catLabel(cat)}
                    </div>
                    <ul className="divide-y divide-border">
                      {items.map((item) => {
                        const locked = item.premium && !premium;
                        const isChecked = !!checked[item.id];
                        return (
                          <li key={item.id} className={`px-5 py-4 flex items-start gap-4 ${locked ? "opacity-60" : ""}`}>
                            <button
                              disabled={locked}
                              onClick={() => toggle(item.id)}
                              className={`mt-0.5 h-6 w-6 rounded-md border grid place-items-center transition-colors shrink-0 ${
                                isChecked
                                  ? "bg-[color:var(--emerald)] border-[color:var(--emerald)] text-white"
                                  : "border-input hover:border-[color:var(--royal)]"
                              }`}
                              aria-label={`Mark ${item.title}`}
                            >
                              {isChecked && <Check className="h-3.5 w-3.5" />}
                            </button>
                            <div className="flex-1">
                              <div className="flex items-center gap-2 flex-wrap">
                                <span className={`font-medium ${isChecked ? "line-through text-muted-foreground" : ""}`}>{item.title}</span>
                                {item.premium && (
                                  <span className="text-[10px] uppercase tracking-wider rounded-full bg-[color:var(--navy)] text-white px-2 py-0.5 inline-flex items-center gap-1">
                                    <Lock className="h-2.5 w-2.5" /> Premium
                                  </span>
                                )}
                              </div>
                              <p className="mt-1 text-sm text-muted-foreground">{item.description}</p>
                            </div>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Timeline */}
          <div>
            <h2 className="font-display text-2xl font-semibold flex items-center gap-2 mb-4">
              <Calendar className="h-5 w-5 text-[color:var(--royal)]" /> Application timeline
            </h2>
            <ol className="relative border-l-2 border-[color:var(--royal)]/20 ml-3 space-y-6">
              {TIMELINE_STEPS.map((s, i) => (
                <li key={i} className="pl-6 relative">
                  <span className="absolute -left-[11px] top-1 h-5 w-5 rounded-full bg-gradient-brand ring-4 ring-background" />
                  <div className="text-xs uppercase tracking-wider font-medium text-[color:var(--royal)]">{s.week}</div>
                  <div className="mt-1 font-display text-lg font-semibold">{s.title}</div>
                  <p className="text-sm text-muted-foreground mt-1">{s.desc}</p>
                </li>
              ))}
            </ol>
          </div>

          {/* Interview prep */}
          <div>
            <h2 className="font-display text-2xl font-semibold flex items-center gap-2 mb-4">
              <MessageCircleQuestion className="h-5 w-5 text-[color:var(--royal)]" /> Interview preparation
            </h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {INTERVIEW_TIPS.map((tip, i) => {
                const locked = i >= 2 && !premium;
                return (
                  <div key={tip.q} className={`rounded-xl border border-border bg-card p-5 ${locked ? "relative" : ""}`}>
                    {locked && (
                      <div className="absolute inset-0 bg-card/85 backdrop-blur-[2px] rounded-xl grid place-items-center">
                        <div className="text-center px-4">
                          <Lock className="h-5 w-5 mx-auto text-[color:var(--navy)]" />
                          <p className="mt-2 text-xs uppercase tracking-wider font-medium">Premium</p>
                          <Link to="/pricing" className="mt-2 inline-block text-xs text-[color:var(--royal)] font-medium">Unlock →</Link>
                        </div>
                      </div>
                    )}
                    <div className="text-xs uppercase tracking-wider font-medium text-[color:var(--royal)]">Question</div>
                    <div className="mt-1 font-display font-semibold">{tip.q}</div>
                    <div className="mt-3 text-xs uppercase tracking-wider font-medium text-[color:var(--emerald)]">How to answer</div>
                    <p className="mt-1 text-sm text-muted-foreground">{tip.a}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right / sidebar */}
        <aside className="space-y-6">
          <div className="rounded-2xl border border-border bg-card p-6 shadow-soft">
            <h3 className="font-display text-lg font-semibold flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-[color:var(--royal)]" /> Premium tools
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              {[
                { icon: Download, t: "Download printable pack" },
                { icon: Printer, t: "Print-ready document organizer" },
                { icon: Bell, t: "Email reminders" },
                { icon: MessageCircleQuestion, t: "Full interview prep library" },
              ].map((f) => (
                <li key={f.t} className="flex items-center gap-3">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[color:var(--secondary)] text-[color:var(--navy)]">
                    <f.icon className="h-4 w-4" />
                  </span>
                  <span>{f.t}</span>
                </li>
              ))}
            </ul>
            <Link
              to="/pricing"
              className="mt-6 w-full inline-flex justify-center items-center gap-2 rounded-full bg-gradient-brand px-5 py-3 text-sm font-medium text-white shadow-soft hover:shadow-elegant"
            >
              Upgrade — from $4.99/wk
            </Link>
          </div>

          <div className="rounded-2xl border border-border bg-[color:var(--secondary)] p-6 text-sm text-muted-foreground">
            <strong className="text-foreground">Reminder:</strong> Beyond Borders prepares and organizes your
            application. Always submit through the official {country.name} government portal.
          </div>
        </aside>
      </section>

      <SiteFooter />
    </div>
  );
}

function catLabel(c: string) {
  return {
    identity: "Identity documents",
    financial: "Financial documents",
    purpose: "Purpose of travel",
    supporting: "Supporting documents",
  }[c] ?? c;
}
