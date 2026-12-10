"use client";

import { useRef, type ElementType, type ReactNode } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type RevealProps = {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  delay?: number;
  /** Vertical travel distance in pixels. */
  y?: number;
  /** Duration in seconds. */
  duration?: number;
  /** Animate every `[data-reveal-item]` child instead of the wrapper itself. */
  stagger?: boolean;
  /** Space between staggered children in seconds. */
  staggerAmount?: number;
  start?: string;
  once?: boolean;
};

/**
 * Declarative scroll reveal built on GSAP + ScrollTrigger.
 * Respects `prefers-reduced-motion` by leaving content untouched.
 */
export default function Reveal({
  children,
  as: Component = "div",
  className,
  delay = 0,
  y = 26,
  duration = 0.85,
  stagger = false,
  staggerAmount = 0.08,
  start = "top 88%",
  once = true,
}: RevealProps) {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!scope.current) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const targets = stagger
        ? scope.current.querySelectorAll("[data-reveal-item]")
        : [scope.current];

      if (!targets.length) return;

      gsap.fromTo(
        targets,
        { autoAlpha: 0, y },
        {
          autoAlpha: 1,
          y: 0,
          duration,
          delay,
          ease: "power3.out",
          stagger: stagger ? staggerAmount : 0,
          scrollTrigger: {
            trigger: scope.current,
            start,
            toggleActions: once ? "play none none none" : "play reverse play reverse",
          },
          clearProps: "transform",
        },
      );
    },
    { scope },
  );

  return (
    <Component ref={scope} className={cn(className)}>
      {children}
    </Component>
  );
}

type RevealItemProps = {
  children: ReactNode;
  className?: string;
  as?: ElementType;
};

/** Child marker for `<Reveal stagger>`. */
export function RevealItem({
  children,
  className,
  as: Component = "div",
}: RevealItemProps) {
  return (
    <Component data-reveal-item className={cn(className)}>
      {children}
    </Component>
  );
}
