import { useEffect, useRef, useState } from "react";
import { cn } from "../lib/utils";

/**
 * Плавное появление блока при попадании во вьюпорт (IntersectionObserver).
 * Уважает prefers-reduced-motion: контент показывается сразу.
 */
export default function Reveal({ children, className, delay = 0, as: Tag = "div" }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;

    if (typeof window === "undefined" || !("IntersectionObserver" in window)) {
      setVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      className={cn("reveal", visible && "is-visible", className)}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  );
}

/** Заголовок секции с надписью-эйрбрау и подзаголовком. */
export function SectionHeading({ eyebrow, title, subtitle, align = "left", className }) {
  return (
    <div className={cn(align === "center" && "mx-auto text-center", "max-w-2xl", className)}>
      {eyebrow ? (
        <div
          className={cn(
            "mb-4 inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-accent",
            align === "center" && "justify-center"
          )}
        >
          <span className="h-px w-6 bg-accent" aria-hidden="true" />
          {eyebrow}
        </div>
      ) : null}
      <h2 className="text-3xl sm:text-4xl lg:text-[42px]">{title}</h2>
      {subtitle ? <p className="mt-4 text-[15px] leading-relaxed text-muted sm:text-base">{subtitle}</p> : null}
    </div>
  );
}
