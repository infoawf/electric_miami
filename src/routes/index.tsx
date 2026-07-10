import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Phone, ShieldCheck, Clock, Zap, BadgeCheck, ChevronLeft, ChevronRight, Star, Check, PlugZap, Lightbulb, Cpu, Wrench, Building2, BatteryCharging } from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { useState } from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Miami Current Electric — Miami-Dade Electricians" },
      { name: "description", content: "Residential and commercial electrical repair, panel upgrades, EV chargers, lighting, and 24/7 emergency service across Miami-Dade County." },
      { property: "og:title", content: "Miami Current Electric — Safe Power. Clear Service." },
      { property: "og:description", content: "Miami-Dade's licensed residential and commercial electricians." },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Home,
});

const HERO_IMG = "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=2000&q=80";

const SERVICES = [
  { n: "01", title: "Electrical Troubleshooting", img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=1200&q=80", featured: true },
  { n: "02", title: "Panel Upgrades", img: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=1200&q=80" },
  { n: "03", title: "EV Charger Install", img: "https://images.unsplash.com/photo-1633174524827-db00a6b7bc74?auto=format&fit=crop&w=1200&q=80" },
  { n: "04", title: "Lighting Design", img: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80" },
  { n: "05", title: "Generators & Backup", img: "https://images.unsplash.com/photo-1581092334651-ddf26d9a09d0?auto=format&fit=crop&w=1200&q=80" },
  { n: "06", title: "Commercial Electrical", img: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80" },
];

function Home() {
  return (
    <SiteLayout transparentHeader>
      <Hero />
      <TrustBar />
      <ServiceSlider />
      <ValueBanner />
      <WhyChoose />
      <NoPower />
      <SafetyRail />
      <Testimonials />
      <FinalCTA />
    </SiteLayout>
  );
}

function Hero() {
  return (
    <section className="px-3 pt-3 md:px-5 md:pt-5">
      <div className="relative overflow-hidden rounded-3xl min-h-[640px] md:min-h-[780px]">
        <img src={HERO_IMG} alt="Miami electrician working near service van" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy/90 via-navy/50 to-navy/5" />
        <div className="relative mx-auto flex max-w-[1280px] flex-col justify-end px-6 py-16 pt-40 md:px-12 md:py-24 md:pt-56 min-h-[640px] md:min-h-[780px]">
          <p className="text-signal text-xs font-bold uppercase tracking-[0.2em]">Miami's Residential &amp; Commercial Electricians</p>
          <h1 className="mt-4 max-w-4xl text-white text-[42px] leading-[1.05] md:text-[72px] font-semibold">
            Power problems solved <span className="text-signal">safely</span>, clearly, and on schedule.
          </h1>
          <p className="mt-6 max-w-2xl text-base md:text-lg text-white/85 leading-relaxed">
            From troubleshooting and panel upgrades to lighting, EV chargers, and commercial work, Miami Current Electric keeps South Florida properties powered and protected.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link to="/contact" className="group inline-flex items-center gap-2 rounded-full bg-signal px-6 py-4 text-sm font-bold text-navy shadow-xl transition hover:-translate-y-0.5">
              Request Service
              <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
            <Link to="/services" className="text-sm font-bold text-white underline-offset-4 hover:underline hover:text-signal inline-flex items-center gap-2">
              Explore services <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-white/80">
            <span className="inline-flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-signal" /> Licensed &amp; insured</span>
            <span className="inline-flex items-center gap-2"><Clock className="h-4 w-4 text-signal" /> 24/7 emergency response</span>
            <span className="inline-flex items-center gap-2"><Building2 className="h-4 w-4 text-signal" /> Residential &amp; commercial</span>
          </div>

          <div className="absolute bottom-6 right-6 hidden md:flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-2xl">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-cloud">
              <Star className="h-5 w-5 fill-amber-warm text-amber-warm" />
            </div>
            <div className="leading-tight">
              <div className="flex items-center gap-1 text-navy font-bold">5.0 <span className="text-xs font-normal text-steel">Google rated</span></div>
              <div className="text-[11px] text-steel">Miami-Dade homeowners &amp; businesses</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function TrustBar() {
  const items = ["Licensed & Insured", "24/7 Emergency", "Residential & Commercial", "Code-Aware Installs", "Miami-Dade Local"];
  return (
    <section className="border-y border-line bg-cloud py-6 mt-14 md:mt-20">
      <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-center gap-x-10 gap-y-3 px-6 text-xs font-bold uppercase tracking-[0.18em] text-navy/70">
        {items.map((i) => (
          <span key={i} className="inline-flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-signal" />{i}</span>
        ))}
      </div>
    </section>
  );
}

function ServiceSlider() {
  const [i, setI] = useState(0);
  const max = Math.max(0, SERVICES.length - 3);
  return (
    <section className="mx-auto max-w-[1280px] px-6 py-20 md:px-12 md:py-28">
      <div className="flex flex-col items-center text-center">
        <p className="eyebrow">Your trusted local electrician</p>
        <h2 className="mt-3 text-4xl md:text-6xl font-semibold max-w-3xl">Focused electrical services, done right the first time.</h2>
      </div>
      <div className="mt-12 overflow-hidden">
        <div
          className="flex gap-5 transition-transform duration-500"
          style={{ transform: `translateX(calc(-${i} * (100% / 3 + 20px / 3)))` }}
        >
          {SERVICES.map((s) => (
            <article
              key={s.n}
              className={`relative shrink-0 overflow-hidden rounded-2xl bg-navy ${
                s.featured ? "w-[90%] md:w-[560px] aspect-[4/5]" : "w-[70%] md:w-[340px] aspect-[3/4]"
              }`}
            >
              <img src={s.img} alt={s.title} className="absolute inset-0 h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/30 to-transparent" />
              <div className="absolute left-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-navy/80 text-signal text-sm font-bold ring-1 ring-white/15">
                {s.n}
              </div>
              <div className="absolute inset-x-0 bottom-0 p-5">
                <h3 className="text-white text-xl md:text-2xl font-semibold">{s.title}</h3>
                {s.featured && (
                  <Link to="/contact" className="mt-4 inline-flex items-center gap-2 rounded-full bg-signal px-4 py-2 text-sm font-bold text-navy">
                    Get a Free Estimate <ArrowUpRight className="h-4 w-4" />
                  </Link>
                )}
                <div className="mt-4 flex items-center justify-between rounded-lg bg-electric px-3 py-2 text-xs font-semibold text-white">
                  <span>Other services</span>
                  <ArrowUpRight className="h-4 w-4" />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
      <div className="mt-8 flex items-center justify-between">
        <div className="h-1 flex-1 rounded-full bg-line">
          <div className="h-full rounded-full bg-navy transition-all" style={{ width: `${((i + 1) / (max + 1)) * 100}%` }} />
        </div>
        <div className="ml-6 flex gap-2">
          <button onClick={() => setI((v) => Math.max(0, v - 1))} className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-white text-navy hover:bg-cloud" aria-label="Previous">
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button onClick={() => setI((v) => Math.min(max, v + 1))} className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-signal text-navy hover:brightness-105" aria-label="Next">
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </section>
  );
}

function ValueBanner() {
  return (
    <section className="mx-auto max-w-[1280px] px-6 md:px-12">
      <div className="relative overflow-hidden rounded-3xl bg-electric px-6 py-10 sm:px-10 md:px-16 md:py-16">
        <div className="absolute inset-0 schematic-bg opacity-40" />
        <div className="relative grid gap-10 md:grid-cols-2 md:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-signal">Do it right</p>
            <h2 className="mt-3 text-white text-3xl sm:text-4xl md:text-5xl font-semibold leading-[1.05]">The first time, every time.</h2>
            <div className="mt-8 flex flex-col sm:flex-row flex-wrap gap-3">
              <Link to="/contact" className="inline-flex items-center justify-center gap-2 rounded-full bg-signal px-5 py-3 text-sm font-bold text-navy">Schedule Service <ArrowUpRight className="h-4 w-4" /></Link>
              <a href="tel:+13055550186" className="inline-flex items-center gap-3 rounded-full bg-white/10 px-4 py-3 text-white ring-1 ring-white/25 backdrop-blur">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-signal text-navy"><Phone className="h-4 w-4" /></span>
                <span className="leading-tight text-left">
                  <span className="block text-[10px] font-bold uppercase tracking-widest text-white/70">Call day or night</span>
                  <span className="block text-sm font-bold">305-555-0186</span>
                </span>
              </a>
            </div>
          </div>
          <div className="relative flex items-center justify-center md:justify-end gap-3 sm:gap-4">
            {["https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=400&q=80",
              "https://images.unsplash.com/photo-1558449028-b53a39d100fc?auto=format&fit=crop&w=400&q=80",
              "https://images.unsplash.com/photo-1581092335397-9583eb92d232?auto=format&fit=crop&w=400&q=80",
            ].map((src, idx) => (
              <div key={src} className={`overflow-hidden rounded-full ring-4 ring-white/20 shrink-0 ${idx === 1 ? "h-24 w-24 sm:h-36 sm:w-36 md:h-52 md:w-52" : "h-16 w-16 sm:h-24 sm:w-24 md:h-32 md:w-32"}`}>
                <img src={src} alt="" className="h-full w-full object-cover" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function WhyChoose() {
  const points = [
    { t: "We're local.", d: "Fast response across Miami-Dade — we know the neighborhoods and the buildings." },
    { t: "We're certified.", d: "Licensed and insured electrical contractors qualified to handle any residential or commercial job." },
    { t: "We're dependable.", d: "Clear communication, on-time arrival, and workmanship you can rely on." },
  ];
  return (
    <section className="mx-auto max-w-[1280px] grid gap-12 px-6 py-24 md:grid-cols-2 md:px-12 md:py-32">
      <div>
        <p className="eyebrow">Precise &amp; concise electrical services</p>
        <h2 className="mt-3 text-4xl md:text-5xl font-semibold">Why choose Miami Current.</h2>
        <ul className="mt-8 space-y-6">
          {points.map((p) => (
            <li key={p.t} className="flex gap-4">
              <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-electric text-white"><Check className="h-4 w-4" /></span>
              <div>
                <div className="font-bold text-navy">{p.t}</div>
                <p className="text-steel">{p.d}</p>
              </div>
            </li>
          ))}
        </ul>
        <Link to="/contact" className="mt-8 inline-flex items-center gap-2 rounded-full bg-signal px-5 py-3 text-sm font-bold text-navy">Request Service <ArrowUpRight className="h-4 w-4" /></Link>
      </div>
      <div className="relative">
        <div className="overflow-hidden rounded-3xl">
          <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=80" alt="Modern Miami home interior with clean lighting" className="h-full w-full object-cover aspect-[4/5] md:aspect-[5/6]" />
        </div>
        <div className="absolute -bottom-6 -left-6 hidden md:flex items-center gap-3 rounded-2xl bg-navy px-4 py-3 text-white shadow-2xl">
          <BadgeCheck className="h-6 w-6 text-signal" />
          <div className="leading-tight text-sm">
            <div className="font-bold">Workmanship guaranteed</div>
            <div className="text-white/60 text-xs">Every install tested &amp; walked-through</div>
          </div>
        </div>
      </div>
    </section>
  );
}

function NoPower() {
  return (
    <section className="bg-cloud">
      <div className="mx-auto grid max-w-[1280px] gap-12 px-6 py-24 md:grid-cols-2 md:items-center md:px-12">
        <div className="order-2 md:order-1 relative overflow-hidden rounded-3xl">
          <img src="https://images.unsplash.com/photo-1556909212-d5b604d0c90d?auto=format&fit=crop&w=1400&q=80" alt="Kitchen interior with lighting" className="h-full w-full object-cover aspect-[4/3]" />
        </div>
        <div className="order-1 md:order-2">
          <p className="eyebrow">Any size electrical job — big or small</p>
          <h2 className="mt-3 text-4xl md:text-5xl font-semibold">No power? No problem.</h2>
          <p className="mt-5 text-steel leading-relaxed">Losing power disconnects you from everything that matters. Miami Current Electric treats outages and urgent electrical issues with the fast, careful attention they deserve.</p>
          <p className="mt-4 text-steel leading-relaxed">Call us first — we'll troubleshoot the problem and get you plugged back in quickly.</p>
          <Link to="/contact" className="mt-8 inline-flex items-center gap-2 rounded-full bg-signal px-5 py-3 text-sm font-bold text-navy">Request Service <ArrowUpRight className="h-4 w-4" /></Link>
        </div>
      </div>
    </section>
  );
}

function SafetyRail() {
  const cols = [
    { icon: Clock, t: "24/7 emergency", d: "Answering calls day and night across Miami-Dade." },
    { icon: Zap, t: "Fast local response", d: "Locally staffed teams for quick dispatch." },
    { icon: ShieldCheck, t: "Licensed & insured", d: "Qualified electrical contractors on every job." },
    { icon: BadgeCheck, t: "Code-aware installs", d: "Work performed to current electrical standards." },
  ];
  return (
    <section className="bg-navy text-white">
      <div className="mx-auto grid max-w-[1280px] gap-y-10 gap-x-8 divide-y divide-white/10 px-6 py-16 md:grid-cols-4 md:divide-x md:divide-y-0 md:px-12">
        {cols.map(({ icon: Icon, t, d }) => (
          <div key={t} className="flex flex-col items-start pt-8 md:pt-0 md:px-8 first:md:pl-0 last:md:pr-0">
            <Icon className="h-9 w-9 text-signal" strokeWidth={1.5} />
            <h3 className="mt-5 text-white text-lg font-semibold">{t}</h3>
            <p className="mt-2 text-sm text-white/65">{d}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Testimonials() {
  const reviews = [
    { name: "Carlos M.", city: "Coral Gables", cat: "Electrical Troubleshooting", body: "The electrician traced the problem to a damaged breaker, explained the repair clearly, and tested everything before leaving." },
    { name: "Andrea T.", city: "Miami", cat: "Panel Upgrade", body: "Our panel upgrade was organized from the estimate through inspection. The team kept us updated throughout the project." },
  ];
  return (
    <section className="mx-auto max-w-[1280px] px-6 py-24 md:px-12">
      <div className="grid gap-6 md:grid-cols-3">
        <div className="rounded-3xl bg-navy p-8 text-white md:col-span-1">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-signal">Customer feedback</p>
          <h2 className="mt-3 text-white text-3xl md:text-4xl font-semibold">What clients say after the power is back on.</h2>
          <p className="mt-4 text-white/70 text-sm leading-relaxed">Clear communication and safe workmanship matter just as much as solving the electrical problem.</p>
          <div className="mt-8 text-xs font-bold uppercase tracking-[0.18em] text-white/60">01 / 04</div>
        </div>
        {reviews.map((r) => (
          <article key={r.name} className="rounded-3xl bg-white border border-line p-8 flex flex-col">
            <div className="flex items-center gap-1 text-amber-warm">
              {[0,1,2,3,4].map(i => <Star key={i} className="h-4 w-4 fill-current" />)}
            </div>
            <p className="mt-5 text-navy leading-relaxed">"{r.body}"</p>
            <div className="mt-auto pt-6 flex items-end justify-between border-t border-line mt-6">
              <div>
                <div className="font-bold text-navy">{r.name}</div>
                <div className="text-xs text-steel">{r.city} · {r.cat}</div>
              </div>
              <span className="font-display text-5xl leading-none text-signal">"</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section className="mx-auto max-w-[1280px] px-6 pb-24 md:px-12">
      <div className="relative overflow-hidden rounded-3xl bg-electric p-10 md:p-16">
        <div className="absolute inset-0 schematic-bg opacity-30" />
        <div className="relative grid gap-10 md:grid-cols-2 md:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-signal">Need an electrician?</p>
            <h2 className="mt-3 text-white text-4xl md:text-5xl font-semibold leading-[1.05]">Let's get your property safely powered.</h2>
            <p className="mt-4 text-white/85 max-w-lg">Tell us what's happening and Miami Current Electric will help determine the right next step.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-signal px-6 py-4 text-sm font-bold text-navy">Schedule Service <ArrowUpRight className="h-4 w-4" /></Link>
              <a href="tel:+13055550186" className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-4 text-sm font-bold text-navy"><Phone className="h-4 w-4" /> Call 305-555-0186</a>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4">
            {[
              "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=400&q=80",
              "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=400&q=80",
              "https://images.unsplash.com/photo-1558449028-b53a39d100fc?auto=format&fit=crop&w=400&q=80",
            ].map((src) => (
              <div key={src} className="overflow-hidden rounded-full aspect-square ring-4 ring-white/20">
                <img src={src} alt="" className="h-full w-full object-cover" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
