import { Link } from "@tanstack/react-router";
import { animate, motion, useInView, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { useEffect, useRef, useState, type ReactNode, type MouseEvent } from "react";
import { cn } from "@/lib/utils";

export function Reveal({ children, delay = 0, className, y = 28 }: { children: ReactNode; delay?: number; className?: string; y?: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeading({ eyebrow, title, intro, light, center = true }: { eyebrow: string; title: string; intro?: string; light?: boolean; center?: boolean }) {
  return (
    <Reveal className={cn("mb-14 max-w-3xl", center && "mx-auto text-center")}>
      <p className="eyebrow">{eyebrow}</p>
      <div className={cn("mt-4 mb-6 h-px w-16 bg-gold-gradient", center && "mx-auto")} />
      <h2 className={cn("text-3xl leading-tight font-semibold sm:text-4xl lg:text-5xl", light ? "text-ivory" : "text-forest")}>{title}</h2>
      {intro && <p className={cn("mt-5 text-base leading-relaxed sm:text-lg", light ? "text-ivory/75" : "text-muted-foreground")}>{intro}</p>}
    </Reveal>
  );
}

const btnBase =
  "group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-sm px-7 py-3.5 text-xs font-bold tracking-[0.2em] uppercase transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold";
export const btnGold = cn(btnBase, "bg-gold-gradient text-forest shadow-gold hover:-translate-y-0.5 hover:brightness-110");
export const btnOutline = cn(btnBase, "border border-gold/70 text-champagne hover:bg-gold/10 hover:border-gold");
export const btnForest = cn(btnBase, "bg-forest text-ivory hover:bg-rich-green hover:-translate-y-0.5");

export function GoldLink({ to, children, variant = "gold", className, hash }: { to: string; children: ReactNode; variant?: "gold" | "outline" | "forest"; className?: string; hash?: string }) {
  const cls = variant === "gold" ? btnGold : variant === "outline" ? btnOutline : btnForest;
  return (
    <Link to={to} {...(hash ? { hash } : {})} className={cn(cls, className)}>
      {children}
    </Link>
  );
}

export function Counter({ value, suffix = "", className }: { value: number; suffix?: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    if (reduce) { setN(value); return; }
    const c = animate(0, value, { duration: 2, ease: "easeOut", onUpdate: (v) => setN(Math.round(v)) });
    return () => c.stop();
  }, [inView, value, reduce]);
  return <span ref={ref} className={className}>{n}{suffix}</span>;
}

export function Tilt({ children, className }: { children: ReactNode; className?: string }) {
  const reduce = useReducedMotion();
  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);
  const rx = useSpring(useTransform(y, [0, 1], [6, -6]), { stiffness: 200, damping: 20 });
  const ry = useSpring(useTransform(x, [0, 1], [-6, 6]), { stiffness: 200, damping: 20 });
  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    if (reduce) return;
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - r.left) / r.width);
    y.set((e.clientY - r.top) / r.height);
  };
  return (
    <motion.div
      onMouseMove={onMove}
      onMouseLeave={() => { x.set(0.5); y.set(0.5); }}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 1000 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function PageHero({ eyebrow, title, intro, image }: { eyebrow: string; title: string; intro?: string; image: string }) {
  return (
    <section className="relative isolate overflow-hidden bg-forest pt-40 pb-24 sm:pt-48 sm:pb-32">
      <img src={image} alt="" fetchPriority="high" className="absolute inset-0 -z-10 h-full w-full object-cover opacity-35" />
      <div className="absolute inset-0 -z-10 bg-linear-to-b from-forest/70 via-forest/85 to-forest" />
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <p className="eyebrow">{eyebrow}</p>
          <div className="mt-4 mb-6 h-px w-16 bg-gold-gradient" />
          <h1 className="max-w-4xl text-4xl leading-tight font-semibold text-ivory sm:text-5xl lg:text-6xl">{title}</h1>
          {intro && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ivory/75">{intro}</p>}
        </Reveal>
      </div>
    </section>
  );
}

export function CrownGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 48" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d="M6 14l10 22h32l10-22-14 10L32 4 20 24z" strokeLinejoin="round" />
      <path d="M14 42h36" />
      <circle cx="32" cy="4" r="2" /><circle cx="6" cy="14" r="2" /><circle cx="58" cy="14" r="2" />
    </svg>
  );
}
