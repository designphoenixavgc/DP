import { Link } from "@tanstack/react-router";
import {
  useEffect,
  useRef,
  useState,
  type ComponentProps,
  type ReactNode,
  forwardRef,
} from "react";
import { cn } from "@/lib/utils";
import { motion, useScroll, useTransform, useSpring, AnimatePresence } from "motion/react";

/* ---------------- Reveal ---------------- */
export function Reveal({
  children,
  delay = 0,
  className,
  as = "div",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: React.ElementType;
}) {
  const Component = motion.create(as as React.ElementType);
  return (
    <Component
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{
        duration: 0.8,
        delay: delay / 1000,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={className}
    >
      {children}
    </Component>
  );
}

/* ---------------- Eyebrow ---------------- */
export function Eyebrow({
  index,
  children,
  tone = "bone",
  className,
}: {
  index?: string;
  children: ReactNode;
  tone?: "bone" | "sage" | "warm";
  className?: string;
}) {
  return (
    <p
      className={cn(
        "eyebrow flex items-center gap-3",
        tone === "bone" && "text-bone/70",
        tone === "sage" && "text-paper/80",
        tone === "warm" && "text-paper",
        className,
      )}
    >
      {index ? <span className="text-paper">{index}</span> : null}
      <span className="h-px w-8 bg-current opacity-40" />
      {children}
    </p>
  );
}

/* ---------------- Magnetic buttons ---------------- */
const pillBase =
  "group relative inline-flex items-center gap-2 overflow-hidden rounded-full px-7 py-4 text-sm font-medium transition-[transform,color] duration-300 ease-out";

export function PillLink({
  children,
  variant = "primary",
  className,
  ...props
}: Omit<ComponentProps<typeof Link>, "children"> & {
  variant?: "primary" | "ghost";
  children?: ReactNode;
}) {
  return (
    <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="inline-block">
      <Link
        data-cursor="hover"
        className={cn(
          pillBase,
          variant === "primary" ? "bg-paper text-ink" : "hairline text-paper hover:text-ink",
          className,
        )}
        {...props}
      >
        <span
          className={cn(
            "absolute inset-0 -z-0 translate-y-full transition-transform duration-[400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0",
            variant === "primary" ? "bg-warm-deep" : "bg-paper",
          )}
        />
        <span className="relative z-10 flex items-center gap-2">{children}</span>
      </Link>
    </motion.div>
  );
}

export function PillButton({
  children,
  variant = "primary",
  className,
  ...props
}: ComponentProps<"button"> & { variant?: "primary" | "ghost" }) {
  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      data-cursor="hover"
      className={cn(
        pillBase,
        variant === "primary" ? "bg-paper text-ink" : "hairline text-paper hover:text-ink",
        className,
      )}
      {...props}
    >
      <span className="absolute inset-0 -z-0 translate-y-full bg-bone transition-transform duration-[400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0" />
      <span className="relative z-10 flex items-center gap-2">{children}</span>
    </motion.button>
  );
}

/* ---------------- Marquee ---------------- */
export function Marquee({
  items,
  reverse,
  className,
}: {
  items: string[];
  reverse?: boolean;
  className?: string;
}) {
  const doubled = [...items, ...items];
  return (
    <div className={cn("group overflow-hidden py-4", className)}>
      <div
        className={cn(
          reverse ? "marquee-track-rev" : "marquee-track",
          "group-hover:[animation-play-state:paused]",
        )}
      >
        {doubled.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="flex shrink-0 items-center gap-6 px-6 text-sm text-bone/60"
          >
            <span className="size-1 rounded-full bg-paper" />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ---------------- CountUp ---------------- */
export function CountUp({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(0);
  const decimals = value % 1 !== 0 ? 1 : 0;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const p = Math.min(1, (now - start) / 1200);
          const eased = 1 - Math.pow(1 - p, 3);
          setDisplay(value * eased);
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      },
      { threshold: 0.5 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [value]);

  return (
    <span ref={ref}>
      {display.toFixed(decimals)}
      {suffix}
    </span>
  );
}

/* ---------------- Custom cursor ---------------- */
export function StudioCursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    setEnabled(true);
    let rx = 0;
    let ry = 0;
    let mx = 0;
    let my = 0;
    let raf = 0;
    const move = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      if (dot.current) dot.current.style.transform = `translate3d(${mx - 4}px, ${my - 4}px, 0)`;
      const target = e.target as HTMLElement | null;
      const hovering = !!target?.closest("a, button, [data-cursor='hover']");
      ring.current?.toggleAttribute("data-active", hovering);
    };
    const loop = () => {
      rx += (mx - rx) * 0.16;
      ry += (my - ry) * 0.16;
      if (ring.current) ring.current.style.translate = `${rx}px ${ry}px`;
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("mousemove", move);
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("mousemove", move);
      cancelAnimationFrame(raf);
    };
  }, []);

  if (!enabled) return null;
  return (
    <div className="pointer-events-none fixed inset-0 z-[100] hidden md:block mix-blend-difference">
      <div ref={dot} className="absolute left-0 top-0 size-2 rounded-full bg-white" />
      <div
        ref={ring}
        className="absolute left-0 top-0 size-8 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white transition-[width,height,background-color,border-color] duration-300 ease-out data-[active]:size-[60px] data-[active]:bg-white"
        style={{ marginLeft: "-16px", marginTop: "-16px" }}
      />
    </div>
  );
}

/* ---------------- Section heading ---------------- */
export function SectionHeading({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.h2
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={cn("display text-[clamp(2.4rem,6vw,5rem)] font-normal text-paper", className)}
    >
      {children}
    </motion.h2>
  );
}

export function Accent({ children }: { children: ReactNode }) {
  return <em className="font-normal italic text-paper/70">{children}</em>;
}
