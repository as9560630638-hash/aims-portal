"use client";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

type State = "idle" | "hidden" | "visible";

export function FadeUp({
  children,
  delay = 0,
  className,
  style,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  style?: CSSProperties;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<State>("idle");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    setState("hidden");
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) { setState("visible"); obs.disconnect(); }
      },
      { threshold: 0.07 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        ...(state === "hidden" && { opacity: 0, transform: "translateY(30px)" }),
        ...(state === "visible" && { opacity: 1, transform: "translateY(0)" }),
        ...(state !== "idle" && {
          transition: `opacity .75s cubic-bezier(.16,1,.3,1) ${delay}ms, transform .75s cubic-bezier(.16,1,.3,1) ${delay}ms`,
        }),
        ...style,
      }}
    >
      {children}
    </div>
  );
}

export function ScaleIn({
  children,
  delay = 0,
  className,
  style,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  style?: CSSProperties;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<State>("idle");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    setState("hidden");
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) { setState("visible"); obs.disconnect(); }
      },
      { threshold: 0.07 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        ...(state === "hidden" && { opacity: 0, transform: "scale(0.94)" }),
        ...(state === "visible" && { opacity: 1, transform: "scale(1)" }),
        ...(state !== "idle" && {
          transition: `opacity .65s cubic-bezier(.16,1,.3,1) ${delay}ms, transform .65s cubic-bezier(.16,1,.3,1) ${delay}ms`,
        }),
        ...style,
      }}
    >
      {children}
    </div>
  );
}
