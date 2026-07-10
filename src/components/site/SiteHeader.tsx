import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, Phone, X, ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/about", label: "About Us" },
  { to: "/contact", label: "Contact Us" },
] as const;

const PHONE_DISPLAY = "305-555-0186";
const PHONE_HREF = "tel:+13055550186";

export function SiteHeader({ transparent = false }: { transparent?: boolean }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => { setOpen(false); }, [pathname]);

  const overHero = transparent && !scrolled;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all ${
          scrolled ? "pt-2" : "pt-3 md:pt-5"
        }`}
      >
        <div className="mx-auto flex max-w-[1480px] items-center justify-between gap-3 px-4 md:px-8">
          {/* Logo */}
          <Link
            to="/"
            className={`flex items-center gap-2 rounded-2xl px-4 py-2.5 backdrop-blur transition ${
              overHero
                ? "bg-navy/60 text-white ring-1 ring-white/15"
                : "bg-white text-navy ring-1 ring-line"
            }`}
            aria-label="Miami Current Electric — home"
          >
            <LogoMark className={overHero ? "text-signal" : "text-electric"} />
            <div className="leading-tight">
              <div className="font-display text-[15px] font-semibold tracking-tight">Miami Current</div>
              <div className={`text-[10px] font-bold uppercase tracking-[0.2em] ${overHero ? "text-white/70" : "text-steel"}`}>Electric</div>
            </div>
          </Link>

          {/* Desktop nav pill */}
          <nav
            className={`hidden lg:flex items-center gap-1 rounded-full px-2 py-2 backdrop-blur ${
              overHero
                ? "bg-navy/60 ring-1 ring-white/15"
                : "bg-white ring-1 ring-line"
            }`}
          >
            {NAV.map((item) => {
              const active = pathname === item.to;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`rounded-full px-4 py-2 text-[14px] font-semibold transition ${
                    active
                      ? overHero
                        ? "bg-white/10 text-signal"
                        : "bg-cloud text-electric"
                      : overHero
                        ? "text-white/90 hover:text-signal"
                        : "text-navy hover:text-electric"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTA pills */}
          <div className="hidden lg:flex items-center gap-2">
            <a
              href={PHONE_HREF}
              className="flex items-center gap-3 rounded-full bg-white px-4 py-2.5 ring-1 ring-line hover:ring-electric transition"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-signal text-navy">
                <Phone className="h-4 w-4" />
              </span>
              <span className="leading-tight">
                <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-steel">Call Day or Night</span>
                <span className="block text-sm font-bold text-navy">{PHONE_DISPLAY}</span>
              </span>
            </a>
            <Link
              to="/contact"
              className="group inline-flex items-center gap-2 rounded-full bg-signal px-5 py-3 text-sm font-bold text-navy shadow-[0_8px_24px_-8px_rgba(6,38,58,0.35)] transition hover:-translate-y-px hover:brightness-105"
            >
              Schedule Service
              <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            className={`lg:hidden inline-flex h-12 w-12 items-center justify-center rounded-2xl transition ${
              overHero ? "bg-white/10 text-white ring-1 ring-white/20" : "bg-white text-navy ring-1 ring-line"
            }`}
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </header>

      {/* Mobile drawer — NAV ONLY */}
      <div
        className={`fixed inset-0 z-50 lg:hidden transition ${open ? "pointer-events-auto" : "pointer-events-none"}`}
        aria-hidden={!open}
      >
        <div
          className={`absolute inset-0 bg-navy/60 transition-opacity ${open ? "opacity-100" : "opacity-0"}`}
          onClick={() => setOpen(false)}
        />
        <aside
          className={`absolute right-0 top-0 h-full w-[86%] max-w-[400px] bg-white shadow-2xl transition-transform duration-300 ${open ? "translate-x-0" : "translate-x-full"}`}
        >
          <div className="flex items-center justify-between border-b border-line px-5 py-4">
            <div className="flex items-center gap-2">
              <LogoMark className="text-electric" />
              <div className="leading-tight">
                <div className="font-display text-sm font-semibold text-navy">Miami Current</div>
                <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-steel">Electric</div>
              </div>
            </div>
            <button
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-cloud text-navy"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <nav className="flex flex-col px-3 py-4">
            {NAV.map((item) => {
              const active = pathname === item.to;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`flex items-center justify-between rounded-xl px-4 py-4 text-lg font-semibold ${
                    active ? "bg-cloud text-electric" : "text-navy hover:bg-cloud"
                  }`}
                >
                  {item.label}
                  <ArrowUpRight className="h-4 w-4 opacity-50" />
                </Link>
              );
            })}
          </nav>
          <div className="px-6 pt-6 text-xs text-steel">
            Licensed &amp; insured electricians serving Miami-Dade County.
          </div>
        </aside>
      </div>
    </>
  );
}

function LogoMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={`h-8 w-8 ${className}`} aria-hidden="true">
      <circle cx="16" cy="16" r="14" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M8 20 L13 10 L16 16 L19 10 L24 20"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="16" cy="24" r="1.5" fill="currentColor" />
    </svg>
  );
}
