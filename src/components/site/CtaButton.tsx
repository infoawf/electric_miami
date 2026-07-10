import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode, ComponentProps } from "react";

type Tone = "signal" | "navy" | "white" | "outline";
type Variant = "pill" | "full";
type Texture = "dots" | "grid" | "diagonal" | "none";

type Props = {
  to?: ComponentProps<typeof Link>["to"];
  href?: string;
  variant?: Variant;
  tone?: Tone;
  texture?: Texture;
  icon?: ReactNode | false;
  children: ReactNode;
  className?: string;
  ariaLabel?: string;
};

const toneClasses: Record<Tone, string> = {
  signal: "bg-signal text-navy hover:brightness-105",
  navy: "bg-navy text-white hover:bg-navy-2",
  white: "bg-white text-navy hover:bg-cloud",
  outline: "bg-transparent text-white ring-1 ring-white/30 hover:bg-white/10",
};

const textureStyle: Record<Texture, React.CSSProperties> = {
  dots: {
    backgroundImage:
      "radial-gradient(currentColor 1px, transparent 1.2px)",
    backgroundSize: "10px 10px",
  },
  grid: {
    backgroundImage:
      "linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)",
    backgroundSize: "14px 14px",
  },
  diagonal: {
    backgroundImage:
      "repeating-linear-gradient(45deg, currentColor 0 1px, transparent 1px 8px)",
  },
  none: {},
};

export function CtaButton({
  to,
  href,
  variant = "pill",
  tone = "signal",
  texture = "dots",
  icon,
  children,
  className = "",
  ariaLabel,
}: Props) {
  const shape =
    variant === "full"
      ? "w-full justify-between rounded-2xl px-6 py-5 text-base"
      : "rounded-full px-6 py-4 text-sm";

  const base =
    "group relative isolate inline-flex items-center gap-3 overflow-hidden font-bold shadow-[0_10px_30px_-12px_rgba(6,38,58,0.35)] transition hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current";

  const iconNode =
    icon === false ? null : (
      <span className="relative z-10 inline-flex h-8 w-8 items-center justify-center rounded-full bg-navy/10 text-current transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
        {icon ?? <ArrowUpRight className="h-4 w-4" />}
      </span>
    );

  const inner = (
    <>
      {/* Texture layer */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.14] mix-blend-multiply"
        style={textureStyle[texture]}
      />
      {/* Corner tick */}
      <span
        aria-hidden
        className="pointer-events-none absolute left-3 top-3 h-1.5 w-1.5 rounded-full bg-current opacity-40"
      />
      <span
        aria-hidden
        className="pointer-events-none absolute right-3 bottom-3 h-1.5 w-1.5 rounded-full bg-current opacity-40"
      />
      <span className="relative z-10 flex-1 text-left">{children}</span>
      {iconNode}
    </>
  );

  const classes = `${base} ${toneClasses[tone]} ${shape} ${className}`;

  if (href) {
    return (
      <a href={href} aria-label={ariaLabel} className={classes}>
        {inner}
      </a>
    );
  }
  return (
    <Link to={to ?? "/"} aria-label={ariaLabel} className={classes}>
      {inner}
    </Link>
  );
}
