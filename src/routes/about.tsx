import { createFileRoute } from "@tanstack/react-router";
import { ShieldCheck, Phone } from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { CtaButton } from "@/components/site/CtaButton";



export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Miami Current Electric — Local Miami-Dade Electricians" },
      { name: "description", content: "Miami Current Electric provides organized scheduling, careful diagnostics, and professional electrical workmanship for South Florida homes and businesses." },
      { property: "og:title", content: "About — Miami Current Electric" },
      { property: "og:description", content: "Electrical work built around safety, clarity, and follow-through." },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

const PRINCIPLES = [
  { t: "Safety before speed", d: "We do it right, not just fast — every job is grounded in safe procedure." },
  { t: "Diagnose before replacing", d: "Understand the cause first. Replacement is a decision, not a default." },
  { t: "Explain the options", d: "Clear recommendations you can weigh before authorizing work." },
  { t: "Protect the property", d: "Respect for the home or business — clean workspace, careful handling." },
  { t: "Test the completed work", d: "Verify function and safety before we leave the site." },
  { t: "Communicate changes early", d: "Scope, schedule, or cost shifts — you hear about it right away." },
];

function AboutPage() {
  return (
    <SiteLayout>
      {/* Hero */}
      <section className="bg-cloud">
        <div className="mx-auto grid max-w-[1280px] gap-12 px-6 py-20 md:grid-cols-2 md:items-center md:px-12 md:py-28">
          <div>
            <p className="eyebrow">About Miami Current</p>
            <h1 className="mt-3 text-5xl md:text-6xl font-semibold leading-[1.05]">Electrical work built around safety, clarity, and follow-through.</h1>
            <p className="mt-6 text-lg text-steel leading-relaxed">Miami Current Electric serves residential and commercial properties with organized scheduling, careful diagnostics, and professional electrical workmanship.</p>
            <div className="mt-8"><CtaButton to="/contact" variant="pill" tone="signal" texture="dots">Contact our team</CtaButton></div>
          </div>
          <div className="relative">
            <div className="overflow-hidden rounded-3xl">
              <img src="https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1400&q=80" alt="Miami Current Electric team" className="aspect-[5/6] h-full w-full object-cover" />
            </div>
            <div className="absolute -bottom-6 -right-6 hidden md:block w-40 h-40 overflow-hidden rounded-2xl ring-8 ring-cloud">
              <img src="https://images.unsplash.com/photo-1581092335397-9583eb92d232?auto=format&fit=crop&w=400&q=80" alt="Panel inspection detail" className="h-full w-full object-cover" />
            </div>
            <span className="absolute -top-4 left-6 inline-flex h-12 w-12 items-center justify-center rounded-full bg-signal font-display font-bold text-navy shadow-lg">01</span>
          </div>
        </div>
      </section>

      {/* Approach */}
      <section className="mx-auto max-w-[1280px] px-6 py-24 md:px-12">
        <div className="max-w-2xl">
          <p className="eyebrow">Our approach</p>
          <h2 className="mt-3 text-4xl md:text-5xl font-semibold">Technical work should still feel easy to understand.</h2>
        </div>
        <div className="mt-12 grid gap-3">
          {PRINCIPLES.map((p, i) => (
            <div key={p.t} className="grid grid-cols-[auto_1fr_auto] items-center gap-6 border border-line rounded-2xl bg-white p-5 md:p-6">
              <span className="font-display text-3xl md:text-4xl font-semibold text-signal w-16">{String(i+1).padStart(2,"0")}</span>
              <div>
                <h3 className="text-lg md:text-xl font-semibold text-navy">{p.t}</h3>
                <p className="text-sm md:text-base text-steel mt-1">{p.d}</p>
              </div>
              <span className="hidden md:flex h-10 w-10 items-center justify-center rounded-md bg-cloud text-electric">
                <ShieldCheck className="h-5 w-5" />
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Residential vs Commercial */}
      <section className="mx-auto max-w-[1280px] px-6 pb-24 md:px-12">
        <div className="grid gap-6 md:grid-cols-2">
          <article className="rounded-3xl bg-white border border-line overflow-hidden">
            <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80" alt="Residential kitchen" className="aspect-[4/3] w-full object-cover" />
            <div className="p-8">
              <p className="eyebrow">Residential</p>
              <h3 className="mt-2 text-2xl font-semibold">Household electrical service, done cleanly.</h3>
              <p className="mt-3 text-steel">Repairs, panel upgrades, lighting, EV chargers, and safety improvements for South Florida homes.</p>
            </div>
          </article>
          <article className="rounded-3xl bg-navy text-white overflow-hidden">
            <img src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80" alt="Commercial interior" className="aspect-[4/3] w-full object-cover opacity-90" />
            <div className="p-8">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-signal">Commercial</p>
              <h3 className="mt-2 text-white text-2xl font-semibold">Electrical support that keeps business moving.</h3>
              <p className="mt-3 text-white/70">Troubleshooting, tenant improvements, lighting systems, and preventive maintenance for offices, retail, restaurants, and multifamily.</p>
            </div>
          </article>
        </div>
      </section>

      {/* Coverage stats */}
      <section className="bg-navy text-white">
        <div className="mx-auto max-w-[1280px] px-6 py-16 md:px-12 grid gap-8 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-white/10">
          {[
            { k: "24/7", v: "Emergency response" },
            { k: "R&C", v: "Residential + commercial" },
            { k: "MD", v: "Miami-Dade coverage" },
            { k: "L&I", v: "Licensed & insured" },
          ].map((s) => (
            <div key={s.k} className="pt-8 md:pt-0 md:px-8 first:md:pl-0">
              <div className="font-display text-5xl font-semibold text-signal">{s.k}</div>
              <div className="mt-2 text-sm text-white/70">{s.v}</div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-[1280px] px-6 py-24 md:px-12">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-4xl md:text-5xl font-semibold">Talk to a Miami-Dade electrician.</h2>
          <p className="mt-4 text-steel">Share the issue and we'll help determine the right next step for your home or business.</p>
        </div>
        <div className="mx-auto mt-10 grid max-w-2xl gap-3 sm:grid-cols-2">
          <CtaButton to="/contact" variant="full" tone="navy" texture="grid">
            <span className="block text-[10px] font-bold uppercase tracking-[0.2em] opacity-70">Send a request</span>
            <span className="block text-lg">Contact Us</span>
          </CtaButton>
          <CtaButton href="tel:+13055550186" variant="full" tone="signal" texture="dots" icon={<Phone className="h-4 w-4" />}>
            <span className="block text-[10px] font-bold uppercase tracking-[0.2em] opacity-70">Call day or night</span>
            <span className="block text-lg">305-555-0186</span>
          </CtaButton>
        </div>
      </section>

    </SiteLayout>
  );
}
