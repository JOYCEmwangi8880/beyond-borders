import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { SiteHeader, SiteFooter } from "@/components/site-chrome";
import { CreditCard, Lock, ShieldCheck, Check, ArrowLeft } from "lucide-react";
import { z } from "zod";

const searchSchema = z.object({
  plan: z.enum(["weekly", "monthly"]).default("weekly"),
});

export const Route = createFileRoute("/checkout")({
  validateSearch: (s) => searchSchema.parse(s),
  head: () => ({
    meta: [
      { title: "Checkout — Beyond Borders" },
      { name: "description", content: "Choose your payment method and unlock premium visa preparation." },
    ],
  }),
  component: Checkout,
});

const PLAN_META = {
  weekly: { name: "Premium Weekly", price: 95, period: "week" },
  monthly: { name: "Premium Monthly", price: 245, period: "month" },
} as const;

type Method = "card" | "paypal" | "applepay" | "googlepay";

const METHODS: { id: Method; label: string; sub: string }[] = [
  { id: "card", label: "Credit or debit card", sub: "Visa, Mastercard, Amex" },
  { id: "paypal", label: "PayPal", sub: "Pay with your PayPal balance or linked account" },
  { id: "applepay", label: "Apple Pay", sub: "One-tap checkout on supported devices" },
  { id: "googlepay", label: "Google Pay", sub: "One-tap checkout with your Google account" },
];

function Checkout() {
  const { plan } = Route.useSearch();
  const meta = PLAN_META[plan as "weekly" | "monthly"];
  const navigate = useNavigate();
  const [method, setMethod] = useState<Method>("card");
  const [status, setStatus] = useState<"idle" | "processing">("idle");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("processing");
    setTimeout(() => {
      navigate({ to: "/checkout/success", search: { plan } });
    }, 1400);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[color:var(--secondary)]/40">
      <SiteHeader />
      <section className="mx-auto max-w-6xl px-6 py-14 w-full">
        <Link to="/pricing" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-4 w-4" /> Back to pricing
        </Link>

        <div className="mt-6 grid gap-8 lg:grid-cols-[1.4fr_1fr]">
          {/* Payment methods */}
          <div className="rounded-3xl border border-border bg-card p-8">
            <h1 className="font-display text-3xl font-semibold">Complete your purchase</h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Choose how you'd like to pay. Your subscription starts immediately after payment.
            </p>

            <div className="mt-8 space-y-3">
              {METHODS.map((m) => {
                const active = method === m.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setMethod(m.id)}
                    className={`w-full text-left rounded-2xl border p-4 flex items-center gap-4 transition-all ${
                      active
                        ? "border-[color:var(--royal)] bg-[color:var(--royal)]/5 ring-2 ring-[color:var(--royal)]/20"
                        : "border-border hover:border-[color:var(--royal)]/50"
                    }`}
                  >
                    <span
                      className={`h-5 w-5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                        active ? "border-[color:var(--royal)]" : "border-border"
                      }`}
                    >
                      {active && <span className="h-2.5 w-2.5 rounded-full bg-[color:var(--royal)]" />}
                    </span>
                    <MethodLogo id={m.id} />
                    <div className="flex-1">
                      <div className="font-medium text-sm">{m.label}</div>
                      <div className="text-xs text-muted-foreground">{m.sub}</div>
                    </div>
                  </button>
                );
              })}
            </div>

            <form onSubmit={submit} className="mt-8">
              {method === "card" && (
                <div className="grid gap-4">
                  <Field label="Cardholder name" placeholder="Jane Doe" />
                  <Field label="Card number" placeholder="4242 4242 4242 4242" />
                  <div className="grid grid-cols-2 gap-4">
                    <Field label="Expiry" placeholder="MM / YY" />
                    <Field label="CVC" placeholder="123" />
                  </div>
                  <Field label="Billing email" type="email" placeholder="you@email.com" />
                </div>
              )}

              {method === "paypal" && (
                <div className="rounded-2xl border border-dashed border-border p-6 text-sm text-muted-foreground">
                  You'll be redirected to <strong className="text-foreground">PayPal</strong> to authorize the payment.
                  After approval you'll return here to unlock premium.
                </div>
              )}

              {(method === "applepay" || method === "googlepay") && (
                <div className="rounded-2xl border border-dashed border-border p-6 text-sm text-muted-foreground">
                  Tap the button below to confirm with{" "}
                  <strong className="text-foreground">{method === "applepay" ? "Apple Pay" : "Google Pay"}</strong>.
                </div>
              )}

              <button
                type="submit"
                disabled={status === "processing"}
                className="mt-6 w-full inline-flex items-center justify-center gap-2 rounded-full bg-gradient-brand px-6 py-3.5 text-white font-medium shadow-soft hover:shadow-elegant transition-shadow disabled:opacity-70"
              >
                <Lock className="h-4 w-4" />
                {status === "processing"
                  ? "Processing…"
                  : method === "paypal"
                    ? `Continue to PayPal · $${meta.price}`
                    : `Pay $${meta.price} securely`}
              </button>

              <p className="mt-3 text-xs text-muted-foreground flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-[color:var(--emerald)]" />
                Payments are encrypted end-to-end. We never store your card details.
              </p>
            </form>
          </div>

          {/* Order summary */}
          <aside className="rounded-3xl border border-border bg-card p-8 h-fit sticky top-24">
            <h2 className="font-display text-lg font-semibold">Order summary</h2>
            <div className="mt-5 flex items-start justify-between gap-4 pb-5 border-b border-border">
              <div>
                <div className="font-medium">{meta.name}</div>
                <div className="text-xs text-muted-foreground">Billed every {meta.period}. Cancel anytime.</div>
              </div>
              <div className="font-display text-xl font-semibold">${meta.price}</div>
            </div>

            <div className="mt-5 flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Subtotal</span>
              <span>${meta.price}.00</span>
            </div>
            <div className="mt-2 flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Taxes</span>
              <span>Calculated at receipt</span>
            </div>
            <div className="mt-5 pt-5 border-t border-border flex items-center justify-between">
              <span className="font-medium">Total due today</span>
              <span className="font-display text-2xl font-semibold">${meta.price}.00</span>
            </div>

            <ul className="mt-6 space-y-2 text-sm">
              {[
                "Instant access after payment",
                "30-day money-back guarantee",
                "Cancel anytime from dashboard",
              ].map((t) => (
                <li key={t} className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-[color:var(--emerald)] mt-0.5" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>
      <SiteFooter />
    </div>
  );
}

function Field({
  label,
  type = "text",
  placeholder,
}: {
  label: string;
  type?: string;
  placeholder?: string;
}) {
  return (
    <label className="block">
      <span className="text-xs font-medium text-muted-foreground">{label}</span>
      <input
        type={type}
        placeholder={placeholder}
        className="mt-1.5 w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[color:var(--royal)]/40"
      />
    </label>
  );
}

function MethodLogo({ id }: { id: Method }) {
  const base = "h-9 w-14 rounded-md flex items-center justify-center text-[10px] font-semibold tracking-wide";
  if (id === "card")
    return (
      <span className={`${base} bg-[color:var(--navy)] text-white`}>
        <CreditCard className="h-4 w-4" />
      </span>
    );
  if (id === "paypal")
    return <span className={`${base} bg-[#003087] text-white`}>PayPal</span>;
  if (id === "applepay")
    return <span className={`${base} bg-black text-white`}> Pay</span>;
  return <span className={`${base} bg-white border border-border text-foreground`}>G Pay</span>;
}
