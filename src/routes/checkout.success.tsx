import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader, SiteFooter } from "@/components/site-chrome";
import { CheckCircle2 } from "lucide-react";
import { z } from "zod";

const searchSchema = z.object({
  plan: z.enum(["weekly", "monthly"]).default("weekly"),
});

export const Route = createFileRoute("/checkout/success")({
  validateSearch: (s) => searchSchema.parse(s),
  head: () => ({
    meta: [{ title: "Payment successful — Beyond Borders" }],
  }),
  component: Success,
});

function Success() {
  const { plan } = Route.useSearch();
  const name = plan === "weekly" ? "Premium Weekly" : "Premium Monthly";
  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />
      <section className="mx-auto max-w-2xl px-6 py-24 w-full text-center">
        <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-[color:var(--emerald)]/15 text-[color:var(--emerald)]">
          <CheckCircle2 className="h-9 w-9" />
        </span>
        <h1 className="mt-6 font-display text-4xl font-semibold">You're in. Welcome to {name}.</h1>
        <p className="mt-3 text-muted-foreground">
          Your premium features are unlocked. Head to your dashboard to see your personalized checklist,
          templates, and reminders.
        </p>
        <Link
          to="/dashboard"
          className="mt-8 inline-flex items-center rounded-full bg-gradient-brand px-6 py-3 text-white font-medium shadow-soft"
        >
          Open my dashboard
        </Link>
      </section>
      <SiteFooter />
    </div>
  );
}
