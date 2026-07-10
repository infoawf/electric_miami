import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Phone, Mail, Clock, MapPin, AlertTriangle } from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { useState, type FormEvent } from "react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { toast } from "sonner";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Miami Current Electric" },
      { name: "description", content: "Request electrical service in Miami-Dade County. Call 305-555-0186 or send a service request online." },
      { property: "og:title", content: "Contact Miami Current Electric" },
      { property: "og:description", content: "Tell us what's happening — we'll help determine the right next step." },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

const FAQ = [
  { q: "How soon will someone respond?", a: "For routine service, expect a response within one business day. Emergency calls are answered 24/7." },
  { q: "What should I do during an electrical emergency?", a: "If there is smoke, fire, or immediate danger, leave the area and call emergency services. For urgent electrical issues without immediate fire risk, call our emergency line." },
  { q: "Can I upload a photo of the issue?", a: "Yes. Photos help our team prepare, but do not remove panel covers or approach unsafe areas to take one." },
  { q: "Do you service commercial properties?", a: "Yes — offices, retail, restaurants, multifamily, and managed buildings across Miami-Dade." },
  { q: "Will I receive an estimate before work begins?", a: "For most non-emergency work, yes. We review options with you before authorizing repairs." },
];

function ContactPage() {
  const [loading, setLoading] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      (e.target as HTMLFormElement).reset();
      toast.success("Service request received", { description: "We'll be in touch shortly. For urgent issues, call 305-555-0186." });
    }, 700);
  }

  return (
    <SiteLayout>
      {/* Hero */}
      <section className="bg-navy text-white">
        <div className="mx-auto max-w-[1280px] px-6 py-20 md:px-12 md:py-24">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-signal">Contact Miami Current</p>
          <h1 className="mt-3 text-white text-5xl md:text-6xl font-semibold leading-[1.05] max-w-3xl">Tell us what's happening.</h1>
          <p className="mt-5 text-white/75 max-w-2xl leading-relaxed">Share the issue, location, and urgency. Our team will help determine the appropriate next step.</p>
        </div>
      </section>

      {/* Form + Info */}
      <section className="mx-auto max-w-[1280px] px-6 py-16 md:px-12 md:py-20 grid gap-8 md:grid-cols-12">
        <form onSubmit={onSubmit} className="md:col-span-7 rounded-3xl bg-white border border-line p-6 md:p-10">
          <h2 className="text-2xl md:text-3xl font-semibold">Request electrical service</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <Field label="Full name" name="name" required />
            <Field label="Phone number" name="phone" type="tel" required />
            <Field label="Email address" name="email" type="email" required />
            <Field label="Service address" name="address" />
            <Field label="City" name="city" />
            <Field label="ZIP" name="zip" />

            <Select label="Property type" name="propertyType" options={["House","Condo","Apartment","Multifamily","Office","Retail","Restaurant","Other commercial"]} />
            <Select label="Service needed" name="service" options={["Emergency","Troubleshooting","Outlet or switch","Panel or breaker","Lighting","EV charger","Generator / surge","Commercial","Not sure"]} />
          </div>
          <div className="mt-4">
            <label className="block text-sm font-semibold text-navy">What are you experiencing?</label>
            <textarea name="details" rows={4} className="mt-2 w-full rounded-xl border border-line px-4 py-3 text-navy placeholder:text-steel/70 focus:outline-none focus:ring-2 focus:ring-electric" placeholder="Describe the issue…" />
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <YesNo label="Smoke, heat, or sparking?" name="hazard" />
            <YesNo label="Is power currently off?" name="poweroff" />
          </div>
          <label className="mt-6 flex gap-3 items-start text-sm text-steel">
            <input type="checkbox" required className="mt-1 h-4 w-4 accent-electric" />
            I agree to receive calls or messages regarding this service request.
          </label>
          <button disabled={loading} className="mt-6 inline-flex items-center gap-2 rounded-full bg-signal px-6 py-4 text-sm font-bold text-navy disabled:opacity-60">
            {loading ? "Sending request…" : "Send Service Request"} <ArrowUpRight className="h-4 w-4" />
          </button>
        </form>

        <aside className="md:col-span-5 space-y-6">
          <div className="rounded-3xl bg-white border border-line p-6 md:p-8">
            <h3 className="text-xl font-semibold">Contact details</h3>
            <ul className="mt-5 space-y-4 text-sm">
              <li className="flex gap-3"><Phone className="mt-0.5 h-5 w-5 text-electric" /><div><div className="text-xs font-bold uppercase tracking-widest text-steel">Phone</div><a href="tel:+13055550186" className="text-navy font-semibold">305-555-0186</a></div></li>
              <li className="flex gap-3"><Mail className="mt-0.5 h-5 w-5 text-electric" /><div><div className="text-xs font-bold uppercase tracking-widest text-steel">Email</div><a href="mailto:service@miamicurrentelectric.com" className="text-navy font-semibold break-all">service@miamicurrentelectric.com</a></div></li>
              <li className="flex gap-3"><MapPin className="mt-0.5 h-5 w-5 text-electric" /><div><div className="text-xs font-bold uppercase tracking-widest text-steel">Service area</div><div className="text-navy">Miami-Dade County &amp; nearby communities</div></div></li>
              <li className="flex gap-3"><Clock className="mt-0.5 h-5 w-5 text-electric" /><div><div className="text-xs font-bold uppercase tracking-widest text-steel">Hours</div><div className="text-navy">Mon–Fri 7a–7p · Sat 8a–5p<br/>Emergency: 24/7</div></div></li>
            </ul>
          </div>

          <div className="rounded-3xl bg-signal p-6 md:p-8">
            <div className="flex items-start gap-3">
              <AlertTriangle className="h-6 w-6 text-navy shrink-0" />
              <div>
                <h3 className="text-xl font-semibold text-navy">Smoke, fire, or immediate danger?</h3>
                <p className="mt-2 text-sm text-navy/85">Leave the area and call emergency services. Do not use an online form for a fire or life-safety emergency.</p>
                <a href="tel:+13055550186" className="mt-4 inline-flex items-center gap-2 rounded-full bg-navy px-5 py-3 text-sm font-bold text-white"><Phone className="h-4 w-4" /> Call 305-555-0186</a>
              </div>
            </div>
          </div>

          <div className="overflow-hidden rounded-3xl border border-line">
            <iframe
              title="Miami-Dade service area map"
              src="https://www.google.com/maps?q=Miami,FL&output=embed"
              loading="lazy"
              className="h-[300px] md:h-[360px] w-full"
            />
          </div>
        </aside>
      </section>

      {/* FAQ */}
      <section className="bg-cloud">
        <div className="mx-auto max-w-[900px] px-6 py-20 md:py-24">
          <p className="eyebrow text-center">Electrical questions</p>
          <h2 className="mt-3 text-center text-4xl md:text-5xl font-semibold">Answers before your appointment.</h2>
          <Accordion type="single" collapsible className="mt-10 space-y-2">
            {FAQ.map((f, i) => (
              <AccordionItem key={f.q} value={f.q} className="border-line bg-white rounded-xl px-5 data-[state=open]:border-electric">
                <AccordionTrigger className="text-left text-navy hover:no-underline">
                  <span className="flex items-baseline gap-4"><span className="text-electric font-bold text-sm">{String(i+1).padStart(2,"0")}</span>{f.q}</span>
                </AccordionTrigger>
                <AccordionContent className="text-steel">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>
    </SiteLayout>
  );
}

function Field({ label, name, type = "text", required }: { label: string; name: string; type?: string; required?: boolean }) {
  return (
    <label className="block">
      <span className="text-sm font-semibold text-navy">{label}{required && <span className="text-electric"> *</span>}</span>
      <input type={type} name={name} required={required} className="mt-2 w-full rounded-xl border border-line px-4 py-3 text-navy placeholder:text-steel/70 focus:outline-none focus:ring-2 focus:ring-electric" />
    </label>
  );
}

function Select({ label, name, options }: { label: string; name: string; options: string[] }) {
  return (
    <label className="block">
      <span className="text-sm font-semibold text-navy">{label}</span>
      <select name={name} className="mt-2 w-full rounded-xl border border-line bg-white px-4 py-3 text-navy focus:outline-none focus:ring-2 focus:ring-electric">
        <option value="">Select…</option>
        {options.map((o) => <option key={o}>{o}</option>)}
      </select>
    </label>
  );
}

function YesNo({ label, name }: { label: string; name: string }) {
  return (
    <div>
      <span className="text-sm font-semibold text-navy">{label}</span>
      <div className="mt-2 flex gap-2">
        {["Yes","No"].map((v) => (
          <label key={v} className="flex-1 cursor-pointer rounded-xl border border-line px-4 py-3 text-sm text-navy hover:border-electric has-[:checked]:bg-navy has-[:checked]:text-white has-[:checked]:border-navy">
            <input type="radio" name={name} value={v} className="sr-only" /> {v}
          </label>
        ))}
      </div>
    </div>
  );
}
