import { Link } from "@tanstack/react-router";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="relative bg-navy text-white">
      <div className="h-1 w-full bg-signal" />
      <div className="mx-auto max-w-[1280px] px-6 py-16 md:px-12 md:py-20">
        <div className="grid gap-12 md:grid-cols-4">
          <div>
            <div className="flex items-center gap-2">
              <svg viewBox="0 0 32 32" className="h-9 w-9 text-signal" aria-hidden="true">
                <circle cx="16" cy="16" r="14" fill="none" stroke="currentColor" strokeWidth="1.5" />
                <path d="M8 20 L13 10 L16 16 L19 10 L24 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx="16" cy="24" r="1.5" fill="currentColor" />
              </svg>
              <div>
                <div className="font-display text-lg font-semibold">Miami Current</div>
                <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/60">Electric</div>
              </div>
            </div>
            <p className="mt-5 text-sm leading-relaxed text-white/70">
              Safe Power. Clear Service. Licensed residential and commercial electricians serving Miami-Dade County and nearby South Florida communities.
            </p>
            <p className="mt-4 text-xs text-white/50">Licensed &amp; insured · FL EC# placeholder</p>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-[0.16em] text-white">Services</h3>
            <ul className="mt-5 space-y-3 text-sm text-white/75">
              {["Electrical Repairs","Panel Upgrades","Lighting","EV Chargers","Generators","Commercial Electrical"].map(s => (
                <li key={s}><Link to="/services" className="hover:text-signal">{s}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-[0.16em] text-white">Navigate</h3>
            <ul className="mt-5 space-y-3 text-sm text-white/75">
              <li><Link to="/" className="hover:text-signal">Home</Link></li>
              <li><Link to="/services" className="hover:text-signal">Services</Link></li>
              <li><Link to="/about" className="hover:text-signal">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-signal">Contact Us</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-[0.16em] text-white">Contact</h3>
            <ul className="mt-5 space-y-3 text-sm text-white/80">
              <li className="flex items-start gap-3"><Phone className="mt-0.5 h-4 w-4 text-signal" /><a href="tel:+13055550186" className="hover:text-signal">305-555-0186</a></li>
              <li className="flex items-start gap-3"><Mail className="mt-0.5 h-4 w-4 text-signal" /><a href="mailto:service@miamicurrentelectric.com" className="hover:text-signal break-all">service@miamicurrentelectric.com</a></li>
              <li className="flex items-start gap-3"><MapPin className="mt-0.5 h-4 w-4 text-signal" /><span>Miami-Dade County, FL</span></li>
              <li className="flex items-start gap-3"><Clock className="mt-0.5 h-4 w-4 text-signal" /><span>Mon–Fri 7a–7p · Sat 8a–5p<br/>Emergency: 24/7</span></li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-white/50 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} Miami Current Electric. All rights reserved.</p>
          <p>Placeholder content · Update contact details, license #, and imagery before launch.</p>
        </div>
      </div>
      <div className="h-20 lg:hidden" aria-hidden />
    </footer>
  );
}
