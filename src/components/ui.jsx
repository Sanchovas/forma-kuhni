import { cn } from "../lib/utils";

const VARIANTS = {
  primary:
    "bg-accent text-white hover:bg-accent-dark active:bg-accent-dark shadow-[0_12px_28px_-12px_rgba(184,107,67,0.85)]",
  secondary:
    "bg-card text-ink border border-line hover:border-ink/25 hover:bg-sand active:bg-sand",
  dark: "bg-ink text-cream hover:bg-ink/90 active:bg-ink",
  ghost: "text-ink hover:bg-sand active:bg-sand",
  ondark: "bg-cream/10 text-cream border border-cream/25 hover:bg-cream/20 backdrop-blur",
};

const SIZES = {
  sm: "px-4 py-2.5 text-[13px] rounded-xl",
  md: "px-5 py-3.5 text-[15px] rounded-2xl",
  lg: "px-7 py-4 text-base rounded-2xl",
};

export function Button({
  variant = "primary",
  size = "md",
  className,
  href,
  icon: Icon,
  iconRight: IconRight,
  children,
  type,
  ...rest
}) {
  const Comp = href ? "a" : "button";
  return (
    <Comp
      href={href}
      type={href ? undefined : type || "button"}
      className={cn(
        "inline-flex select-none items-center justify-center gap-2 font-semibold leading-none transition-all duration-200 outline-none",
        "focus-visible:ring-4 focus-visible:ring-accent/25 disabled:cursor-not-allowed disabled:opacity-60",
        "active:scale-[0.985]",
        VARIANTS[variant],
        SIZES[size],
        className
      )}
      {...rest}
    >
      {Icon ? <Icon className="h-[18px] w-[18px] shrink-0" aria-hidden="true" /> : null}
      {children}
      {IconRight ? <IconRight className="h-[18px] w-[18px] shrink-0" aria-hidden="true" /> : null}
    </Comp>
  );
}

export function Badge({ className, children, icon: Icon, ...rest }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-accent/25 bg-accent-soft px-3.5 py-1.5 text-[12px] font-semibold text-accent-dark",
        className
      )}
      {...rest}
    >
      {Icon ? <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" /> : null}
      {children}
    </span>
  );
}

export function Card({ className, children, ...rest }) {
  return (
    <div className={cn("rounded-3xl border border-line bg-card shadow-soft", className)} {...rest}>
      {children}
    </div>
  );
}

export function Chip({ className, children }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-lg border border-line bg-sand px-2.5 py-1 text-[12px] font-medium text-muted",
        className
      )}
    >
      {children}
    </span>
  );
}

/** Техническая строка «подпись — значение» в моноширинном шрифте. */
export function SpecRow({ label, value, className }) {
  return (
    <div className={cn("flex items-baseline justify-between gap-4 border-b border-line/70 py-2.5 last:border-0", className)}>
      <span className="text-[13px] text-muted">{label}</span>
      <span className="font-mono text-[13px] font-medium text-ink">{value}</span>
    </div>
  );
}

export function Spinner({ className }) {
  return (
    <span
      className={cn("inline-block h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent", className)}
      aria-hidden="true"
    />
  );
}
