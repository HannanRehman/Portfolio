"use client";

import { cn } from "@/lib/utils";
import { motion, useMotionTemplate, useMotionValue } from "motion/react";
import type { MouseEvent, ReactNode } from "react";

// Spotlight card adapted from Magic UI's MagicCard (MIT): a soft glow and a lit
// border follow the pointer while it is over the card.
export function MagicCard({
  children,
  className,
  gradientSize = 240,
}: {
  children: ReactNode;
  className?: string;
  gradientSize?: number;
}) {
  const x = useMotionValue(-gradientSize);
  const y = useMotionValue(-gradientSize);

  const glow = useMotionTemplate`radial-gradient(${gradientSize}px circle at ${x}px ${y}px, var(--spotlight), transparent 100%)`;
  const edge = useMotionTemplate`radial-gradient(${gradientSize}px circle at ${x}px ${y}px, var(--primary), var(--border) 100%)`;

  function onMove(e: MouseEvent<HTMLDivElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    x.set(e.clientX - r.left);
    y.set(e.clientY - r.top);
  }
  function onLeave() {
    x.set(-gradientSize);
    y.set(-gradientSize);
  }

  return (
    <div onMouseMove={onMove} onMouseLeave={onLeave} className={cn("group relative rounded-xl", className)}>
      <motion.div aria-hidden className="pointer-events-none absolute inset-0 rounded-xl" style={{ background: edge }} />
      <div aria-hidden className="pointer-events-none absolute inset-px rounded-[calc(var(--radius-xl)-1px)] bg-card" />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-px rounded-[calc(var(--radius-xl)-1px)] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: glow }}
      />
      <div className="relative h-full">{children}</div>
    </div>
  );
}
