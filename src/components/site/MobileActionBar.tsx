import { Link } from "@tanstack/react-router";
import { Phone, CalendarClock } from "lucide-react";

export function MobileActionBar() {
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-30 lg:hidden border-t border-line bg-white shadow-[0_-8px_24px_-12px_rgba(6,38,58,0.2)]"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <div className="grid grid-cols-2 gap-2 p-2">
        <a
          href="tel:+13055550186"
          className="flex items-center justify-center gap-2 rounded-xl bg-cloud px-3 py-3 text-navy"
        >
          <Phone className="h-5 w-5" />
          <span className="leading-tight text-left">
            <span className="block text-sm font-bold">Call Now</span>
            <span className="block text-[11px] text-steel">305-555-0186</span>
          </span>
        </a>
        <Link
          to="/contact"
          className="flex items-center justify-center gap-2 rounded-xl bg-signal px-3 py-3 text-navy"
        >
          <CalendarClock className="h-5 w-5" />
          <span className="text-sm font-bold">Schedule Service</span>
        </Link>
      </div>
    </div>
  );
}
