import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { SiteHeader, SiteFooter } from "@/components/site-chrome";
import { COUNTRIES, VISA_TYPES, type VisaType } from "@/lib/immigration-data";
import { saveSelection } from "@/lib/selection-store";
import { ArrowRight, Check } from "lucide-react";
import { z } from "zod";

const searchSchema = z.object({
  country: z.string().optional(),
  type: z.enum(["tourist", "student", "work", "family"]).optional(),
});

export const Route = createFileRoute("/get-started")({
  validateSearch: (s) => searchSchema.parse(s),
  head: () => ({
    meta: [
      { title: "Get Started — Beyond Borders" },
      { name: "description", content: "Pick a destination country and visa type. We'll build your personalized preparation pack." },
    ],
  }),
  component: GetStarted,
});

function GetStarted() {
  const search = Route.useSearch();
  const navigate = useNavigate();
  const [country, setCountry] = useState<string | undefined>(search.country);
  const [visaType, setVisaType] = useState<VisaType | undefined>(search.type);
  const [travelDate, setTravelDate] = useState<string>("");

  useEffect(() => {
    if (search.country) setCountry(search.country);
    if (search.type) setVisaType(search.type);
  }, [search]);

  const canContinue = country && visaType;

  const submit = () => {
    if (!country || !visaType) return;
    saveSelection({ countrySlug: country, visaType, travelDate, updatedAt: Date.now() });
    navigate({ to: "/dashboard" });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />
      <section className="mx-auto max-w-4xl px-6 py-16 w-full">
        <p className="text-sm font-medium text-[color:var(--royal)] uppercase tracking-wider">Get started</p>
        <h1 className="mt-2 font-display text-5xl font-semibold">Build your preparation pack.</h1>
        <p className="mt-3 text-muted-foreground max-w-2xl">
          Two quick questions. Your dashboard adapts to your destination and visa category.
        </p>

        <div className="mt-12 space-y-10">
          <Step number={1} title="Where are you applying to?">
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {COUNTRIES.map((c) => {
                const active = country === c.slug;
                return (
                  <button
                    key={c.slug}
                    onClick={() => setCountry(c.slug)}
                    className={`text-left rounded-2xl border p-4 transition-all relative overflow-hidden group ${
                      active
                        ? "border-[color:var(--royal)] shadow-elegant ring-2 ring-[color:var(--royal)]/30"
                        : "border-border hover:border-[color:var(--royal)]/50 hover:shadow-soft"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{c.flag}</span>
                      <div>
                        <div className="font-display font-semibold">{c.name}</div>
                        <div className="text-xs text-muted-foreground">{c.processingTime}</div>
                      </div>
                      {active && (
                        <span className="ml-auto inline-flex h-6 w-6 items-center justify-center rounded-full bg-[color:var(--emerald)] text-white">
                          <Check className="h-3.5 w-3.5" />
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </Step>

          <Step number={2} title="What kind of visa?">
            <div className="grid gap-3 sm:grid-cols-2">
              {VISA_TYPES.map((v) => {
                const active = visaType === v.slug;
                return (
                  <button
                    key={v.slug}
                    onClick={() => setVisaType(v.slug)}
                    className={`text-left rounded-2xl border p-5 transition-all ${
                      active
                        ? "border-[color:var(--royal)] shadow-elegant ring-2 ring-[color:var(--royal)]/30"
                        : "border-border hover:border-[color:var(--royal)]/50 hover:shadow-soft"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <span className="text-2xl">{v.icon}</span>
                      <div className="flex-1">
                        <div className="font-display font-semibold">{v.label}</div>
                        <div className="text-sm text-muted-foreground mt-0.5">{v.description}</div>
                      </div>
                      {active && (
                        <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[color:var(--emerald)] text-white shrink-0">
                          <Check className="h-3.5 w-3.5" />
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </Step>

          <Step number={3} title="Approximate travel date (optional)">
            <input
              type="date"
              value={travelDate}
              onChange={(e) => setTravelDate(e.target.value)}
              className="w-full max-w-xs rounded-lg border border-input bg-background px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-[color:var(--royal)]/40"
            />
          </Step>

          <div className="pt-4">
            <button
              onClick={submit}
              disabled={!canContinue}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-brand px-8 py-3.5 text-white font-medium shadow-soft hover:shadow-elegant transition-shadow disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Open my dashboard <ArrowRight className="h-4 w-4" />
            </button>
            <p className="mt-3 text-xs text-muted-foreground">Free to start. No account required.</p>
          </div>
        </div>
      </section>
      <SiteFooter />
    </div>
  );
}

function Step({ number, title, children }: { number: number; title: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="flex items-center gap-3">
        <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[color:var(--navy)] text-white text-sm font-medium">{number}</span>
        <h2 className="font-display text-2xl font-semibold">{title}</h2>
      </div>
      <div className="mt-5">{children}</div>
    </div>
  );
}
