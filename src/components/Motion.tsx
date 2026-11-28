"use client";

import { useEffect, useRef, useState, type CSSProperties, type ElementType, type ReactNode } from "react";

// Fades children in when they scroll into view. Order sets a small stagger.
export function Reveal({
  children,
  order = 0,
  as: Tag = "div",
  className = "",
}: {
  children: ReactNode;
  order?: number;
  as?: ElementType;
  className?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") return setVisible(true);
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag ref={ref} data-visible={visible} className={`reveal ${className}`} style={{ "--i": order } as CSSProperties}>
      {children}
    </Tag>
  );
}

// Counts up from 0 to `value` once, easing out.
export function CountUp({ value, decimals = 0, duration = 1400 }: { value: number; decimals?: number; duration?: number }) {
  const [shown, setShown] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return setShown(value);
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      setShown(value * (1 - Math.pow(1 - t, 3)));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [value, duration]);

  return <>{shown.toFixed(decimals)}</>;
}

// Circular score that fills to `score` (0-100) with the number counting up.
export function ScoreRing({ score, size = "lg" }: { score: number; size?: "md" | "lg" }) {
  const outer = size === "lg" ? "size-24" : "size-16";
  const inner = size === "lg" ? "size-[76px]" : "size-12";
  return (
    <div
      className={`score-ring ${outer} shrink-0 rounded-full flex items-center justify-center`}
      style={{ "--target": score } as CSSProperties}
      role="img"
      aria-label={`Score ${score} out of 100`}
    >
      <div className={`${inner} rounded-full bg-ink flex flex-col items-center justify-center`}>
        <span className={`${size === "lg" ? "text-[26px]" : "text-base"} font-bold leading-none`}>
          <CountUp value={score} />
        </span>
        {size === "lg" && <span className="text-xs text-neutral-300">/ 100</span>}
      </div>
    </div>
  );
}

export function TypingDots({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center gap-2" role="status">
      <span className="inline-flex gap-1" aria-hidden>
        <span className="typing-dot size-1.5 rounded-full bg-brand-deep" />
        <span className="typing-dot size-1.5 rounded-full bg-brand" />
        <span className="typing-dot size-1.5 rounded-full bg-brand-light" />
      </span>
      {label}
    </span>
  );
}
