import React, { useEffect, useRef, useState } from "react";

interface RevealProps {
  children: React.ReactNode;
  direction?: "up" | "left" | "right" | "fade";
  delay?: number;
  className?: string;
  style?: React.CSSProperties;
}

export function Reveal({
  children,
  direction = "up",
  delay = 0,
  className = "",
  style = {},
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (typeof window === "undefined" || !("IntersectionObserver" in window)) {
      setRevealed(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRevealed(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  let animClass = "reveal-init";
  if (direction === "left") animClass = "reveal-left";
  else if (direction === "right") animClass = "reveal-right";
  else if (direction === "fade") animClass = "reveal-fade";

  return (
    <div
      ref={ref}
      className={`${animClass} ${revealed ? "revealed" : ""} ${className}`}
      style={{
        ...style,
        transitionDelay: `${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

interface StatCounterProps {
  value: string;
  label: string;
  subtext?: string;
  duration?: number;
  variant?: "dark" | "light";
}

export function StatCounter({
  value,
  label,
  subtext,
  duration = 1600,
  variant = "dark",
}: StatCounterProps) {
  const [displayValue, setDisplayValue] = useState(value);
  const [hasAnimated, setHasAnimated] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const prefix = value.startsWith("#") ? "#" : "";
  const suffix = value.includes("+") ? "+" : "";
  const numericMatch = value.replace(/[^0-9]/g, "");
  const targetNum = numericMatch ? parseInt(numericMatch, 10) : 0;
  const hasComma = value.includes(",");

  useEffect(() => {
    const el = containerRef.current;
    if (!el || targetNum === 0) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          observer.unobserve(el);

          const startTime = performance.now();
          const startNum =
            targetNum > 1000 && targetNum !== 1977
              ? Math.floor(targetNum * 0.7)
              : 0;

          const updateCount = (now: number) => {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const easeOut = 1 - Math.pow(1 - progress, 3);
            const current = Math.floor(startNum + (targetNum - startNum) * easeOut);

            const formatted = hasComma
              ? current.toLocaleString("en-US")
              : current.toString();

            setDisplayValue(`${prefix}${formatted}${suffix}`);

            if (progress < 1) {
              requestAnimationFrame(updateCount);
            } else {
              setDisplayValue(value);
            }
          };

          requestAnimationFrame(updateCount);
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [hasAnimated, targetNum, duration, value, prefix, suffix, hasComma]);

  const isDark = variant === "dark";

  return (
    <div
      ref={containerRef}
      className="py-4 px-3 sm:px-5 text-left"
    >
      <div
        className="font-semibold tracking-tight leading-none mb-2"
        style={{
          fontFamily: "Lora, Georgia, serif",
          fontSize: "clamp(2rem, 3vw, 2.75rem)",
          color: isDark ? "#D4BC8A" : "#24235C",
        }}
      >
        {displayValue}
      </div>
      <div
        className="text-sm font-semibold mb-1"
        style={{ color: isDark ? "#FFFFFF" : "#0F172A" }}
      >
        {label}
      </div>
      {subtext && (
        <div
          className="text-xs leading-snug"
          style={{ color: isDark ? "#94A3B8" : "#64748B" }}
        >
          {subtext}
        </div>
      )}
    </div>
  );
}
