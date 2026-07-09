import { Link, useRouterState } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { to: "/", label: "Home" },
  { to: "/countries", label: "Countries" },
  { to: "/get-started", label: "Get Started" },
  { to: "/pricing", label: "Pricing" },
  { to: "/dashboard", label: "Dashboard" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-background/70 border-b border-border/60">
      <div className="mx-auto max-w-7xl px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-brand text-white shadow-soft">
            <span className="text-lg font-display font-semibold">B</span>
          </span>
          <span className="font-display text-lg font-semibold tracking-tight">
            beyond<span className="text-[color:var(--royal)]">borders</span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {links.map((l) => {
            const active = pathname === l.to || (l.to !== "/" && pathname.startsWith(l.to));
            return (
              <Link
                key={l.to}
                to={l.to}
                className={`px-3 py-2 text-sm rounded-md transition-colors ${
                  active ? "text-[color:var(--navy)] font-medium" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {l.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center gap-2">
          <Link
            to="/get-started"
            className="inline-flex items-center rounded-full bg-gradient-brand px-5 py-2 text-sm font-medium text-white shadow-soft hover:shadow-elegant transition-shadow"
          >
            Start free
          </Link>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="md:hidden p-2 rounded-md hover:bg-muted"
          aria-label="Toggle menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-border bg-background">
          <nav className="px-6 py-4 flex flex-col gap-2">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className="py-2 text-sm text-foreground"
              >
                {l.label}
              </Link>
            ))}
            <Link
              to="/get-started"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex justify-center rounded-full bg-gradient-brand px-5 py-2.5 text-sm font-medium text-white"
            >
              Start free
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-border mt-24 bg-[color:var(--navy)] text-white/80">
      <div className="mx-auto max-w-7xl px-6 py-14 grid gap-10 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-white">
              <span className="text-lg font-display">B</span>
            </span>
            <span className="font-display text-lg font-semibold text-white">beyondborders</span>
          </div>
          <p className="mt-4 text-sm max-w-md leading-relaxed">
            Beyond Borders is a <strong className="text-white">visa application preparation and organization tool</strong>.
            We do not issue visas, submit applications on your behalf, or guarantee outcomes.
            Always verify requirements with the official government portal of your destination.
          </p>
        </div>
        <div>
          <h4 className="text-white font-medium text-sm mb-3">Product</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/countries" className="hover:text-white">Countries</Link></li>
            <li><Link to="/get-started" className="hover:text-white">Get Started</Link></li>
            <li><Link to="/pricing" className="hover:text-white">Pricing</Link></li>
            <li><Link to="/dashboard" className="hover:text-white">Dashboard</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-medium text-sm mb-3">Legal</h4>
          <ul className="space-y-2 text-sm">
            <li>Preparation tool only</li>
            <li>Not a licensed advisor</li>
            <li>Privacy & data handling</li>
            <li>© {new Date().getFullYear()} Beyond Borders</li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
