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
  style = {}
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Check if IntersectionObserver is available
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
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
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
        transitionDelay: `${delay}ms`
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
}

export function StatCounter({ value, label, subtext, duration = 1800 }: StatCounterProps) {
  const [displayValue, setDisplayValue] = useState(value);
  const [hasAnimated, setHasAnimated] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Extract prefix, number, and suffix
  // e.g. "6,000+" -> prefix: "", number: 6000, suffix: "+"
  // e.g. "#1" -> prefix: "#", number: 1, suffix: ""
  // e.g. "1977" -> prefix: "", number: 1977, suffix: ""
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
          const startNum = targetNum > 1000 && targetNum !== 1977 ? Math.floor(targetNum * 0.7) : 0;

          const updateCount = (now: number) => {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);
            // Ease out cubic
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

  return (
    <div
      ref={containerRef}
      style={{
        backgroundColor: "rgba(255, 255, 255, 0.05)",
        border: "1px solid rgba(212, 188, 138, 0.2)",
        borderRadius: "10px",
        padding: "1.8rem 1.2rem",
        textAlign: "center",
        transition: "transform 0.3s ease, border-color 0.3s ease",
        willChange: "transform"
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.transform = "translateY(-4px)";
        (e.currentTarget as HTMLElement).style.borderColor = "rgba(212, 188, 138, 0.4)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
        (e.currentTarget as HTMLElement).style.borderColor = "rgba(212, 188, 138, 0.2)";
      }}
    >
      <div
        style={{
          fontFamily: "Lora, serif",
          fontWeight: 700,
          fontSize: "2.4rem",
          color: "#D4BC8A", // Warm Heritage Gold
          marginBottom: "0.4rem",
          letterSpacing: "0.02em"
        }}
      >
        {displayValue}
      </div>
      <div
        style={{
          fontFamily: "Poppins, sans-serif",
          fontWeight: 600,
          fontSize: "0.95rem",
          color: "#FFFFFF",
          marginBottom: "0.3rem"
        }}
      >
        {label}
      </div>
      {subtext && (
        <div style={{ fontSize: "0.78rem", color: "#94A3B8" }}>
          {subtext}
        </div>
      )}
    </div>
  );
}
