import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Phone, Cpu } from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Electrical Services in Miami-Dade — Miami Current Electric" },
      { name: "description", content: "Panel upgrades, EV chargers, lighting, generators, troubleshooting, and commercial electrical services across Miami-Dade County." },
      { property: "og:title", content: "Electrical Services — Miami Current Electric" },
      { property: "og:description", content: "Residential and commercial electrical work across Miami-Dade." },
      { property: "og:url", content: "/services" },
    ],
    links: [{ rel: "canonical", href: "/services" }],
  }),
  component: ServicesPage,
});


const MODULES = [
  { id: "emergency", n: "01", title: "Emergency electrical", body: "Partial power loss, burning odors, sparking outlets, tripping breakers, and other urgent electrical concerns handled 24/7.", items: ["Partial power loss","Burning odor investigation","Sparking outlets","Tripping breakers","Damaged components","Emergency shutoff guidance"] },
  { id: "repairs", n: "02", title: "Repairs & troubleshooting", body: "Careful diagnosis before replacement. We identify the cause, explain the options, and complete the repair with clean workmanship.", items: ["Outlet & switch repair","Circuit repair","Breaker replacement","GFCI / AFCI issues","Flickering lights","Electrical noise investigation"] },
  { id: "panels", n: "03", title: "Panel & service upgrades", body: "From replacing an aging panel to adding dedicated circuits, we evaluate service capacity and bring installations up to current standards.", items: ["Panel replacement","Breaker panel upgrades","Service capacity evaluation","Subpanel installation","Dedicated circuits","Code-correction work"] },
  { id: "lighting", n: "04", title: "Lighting & installations", body: "Thoughtful interior and exterior lighting design and installation for homes and businesses across Miami-Dade.", items: ["Recessed & pendant","Landscape lighting","Security lighting","Ceiling fans","Smart controls","Exterior lighting"] },
  { id: "ev", n: "05", title: "EV chargers", body: "Level 2 home charging, dedicated circuits, load evaluation, and commercial EV consultation for Miami-Dade properties.", items: ["Home EV installation","Level 2 charging","Dedicated circuits","Charger replacement","Load evaluation","Commercial consultation"] },
  { id: "backup", n: "06", title: "Backup power & protection", body: "Standby generator connections, transfer equipment, and whole-home surge protection to keep critical circuits online.", items: ["Standby generator connections","Portable generator inlets","Transfer equipment","Whole-home surge protection","Critical circuit planning","Smoke & CO detectors"] },
  { id: "commercial", n: "07", title: "Commercial electrical", body: "Repairs, upgrades, tenant improvements, and preventive maintenance for offices, retail, restaurants, and multifamily properties.", items: ["Commercial troubleshooting","Tenant improvements","Lighting systems","Dedicated equipment circuits","Preventive maintenance","Property-management service"] },
];

const PROCESS = [
  { n: "01", t: "Request service", d: "Tell us what's happening and where." },
  { n: "02", t: "Confirm appointment", d: "Receive a service window and prep details." },
  { n: "03", t: "Diagnose the issue", d: "Your electrician inspects and identifies the cause." },
  { n: "04", t: "Complete & test", d: "Work completed, tested, and reviewed with you." },
];

function ServicesPage() {
  return (
    <SiteLayout>
      {/* Hero */}
      <section className="bg-navy text-white">
        <div className="mx-auto grid max-w-[1280px] gap-12 px-6 py-20 md:grid-cols-2 md:items-center md:px-12 md:py-28">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-signal">Electrical services</p>
            <h1 className="mt-3 text-white text-5xl md:text-6xl font-semibold leading-[1.05]">Safe solutions for homes, businesses, and growing power needs.</h1>
            <p className="mt-5 max-w-xl text-white/75 leading-relaxed">Explore electrical troubleshooting, installations, safety improvements, panel work, lighting, EV charging, generators, and commercial service.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-signal px-6 py-4 text-sm font-bold text-navy">Schedule Service <ArrowUpRight className="h-4 w-4" /></Link>
              <a href="tel:+13055550186" className="inline-flex items-center gap-2 rounded-full bg-white/10 px-5 py-4 text-sm font-bold text-white ring-1 ring-white/20"><Phone className="h-4 w-4" /> 305-555-0186</a>
            </div>
          </div>
          <div className="relative">
            <div className="overflow-hidden rounded-3xl">
              <img src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=1400&q=80" alt="Electrician inspecting modern electrical panel" className="aspect-[4/5] h-full w-full object-cover" />
            </div>
            <span className="absolute -bottom-3 left-6 inline-flex items-center gap-2 rounded-full bg-signal px-4 py-2 text-xs font-bold uppercase tracking-widest text-navy">Residential + Commercial</span>
          </div>
        </div>
      </section>


      {/* Service modules */}
      <section className="mx-auto max-w-[1280px] px-6 py-20 md:px-12 md:py-24 space-y-16">
        {MODULES.map((m, idx) => (
          <article key={m.id} id={m.id} className={`grid gap-10 md:grid-cols-12 md:items-start ${idx % 2 ? "" : ""}`}>
            <div className="md:col-span-4">
              <div className="flex items-baseline gap-3">
                <span className="font-display text-6xl font-semibold text-signal">{m.n}</span>
                <span className="h-px flex-1 bg-line" />
              </div>
              <h2 className="mt-4 text-3xl md:text-4xl font-semibold">{m.title}</h2>
            </div>
            <div className="md:col-span-8 rounded-3xl border border-line bg-white p-8">
              <div className="h-1 w-16 bg-electric rounded-full mb-6" />
              <p className="text-steel leading-relaxed">{m.body}</p>
              <ul className="mt-6 grid gap-2 sm:grid-cols-2">
                {m.items.map((i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-navy">
                    <Cpu className="h-4 w-4 text-electric" /> {i}
                  </li>
                ))}
              </ul>
              <Link to="/contact" className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-electric">
                Request service <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </article>
        ))}
      </section>

      {/* Process */}
      <section className="bg-cloud">
        <div className="mx-auto max-w-[1280px] px-6 py-20 md:px-12 md:py-24">
          <div className="max-w-2xl">
            <p className="eyebrow">How service works</p>
            <h2 className="mt-3 text-4xl md:text-5xl font-semibold">From service request to final safety check.</h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-4 relative">
            <div className="absolute top-8 left-0 right-0 hidden md:block h-px bg-electric/30" />
            {PROCESS.map(p => (
              <div key={p.n} className="relative bg-white border border-line rounded-2xl p-6">
                <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-md bg-signal text-navy font-bold">{p.n}</div>
                <h3 className="text-lg font-semibold text-navy">{p.t}</h3>
                <p className="mt-2 text-sm text-steel">{p.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-[1280px] px-6 py-20 md:px-12">
        <div className="rounded-3xl bg-navy p-10 md:p-16 text-white text-center relative overflow-hidden">
          <div className="absolute inset-0 schematic-bg opacity-20" />
          <div className="relative">
            <h2 className="text-white text-4xl md:text-5xl font-semibold">Not sure which service you need?</h2>
            <p className="mt-4 text-white/70 max-w-xl mx-auto">Describe the issue and we'll help you determine the right next step.</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-signal px-6 py-4 text-sm font-bold text-navy">Start Service Request <ArrowUpRight className="h-4 w-4" /></Link>
              <a href="tel:+13055550186" className="inline-flex items-center gap-2 rounded-full bg-white/10 px-5 py-4 text-sm font-bold text-white ring-1 ring-white/20"><Phone className="h-4 w-4" /> 305-555-0186</a>
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
