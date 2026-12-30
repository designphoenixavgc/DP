import { Link } from "@tanstack/react-router";
import { useEffect, useState, useRef } from "react";
import { Menu, X, ArrowUpRight, ChevronDown } from "lucide-react";
import { STUDIO, courseCatalog as courses } from "@/lib/studio";
import { PillLink } from "./primitives";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "motion/react";

const links = [
  { to: "/", label: "Home" },
  { to: "/portfolio", label: "Portfolio" },
  { to: "/success-stories", label: "Success Stories" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

// Group courses by track for dropdown
const coursesByTrack = courses.reduce(
  (acc, course) => {
    if (!acc[course.track]) acc[course.track] = [];
    acc[course.track]!.push(course);
    return acc;
  },
  {} as Record<string, typeof courses>,
);

export function SiteNav() {
  const [condensed, setCondensed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [coursesOpen, setCoursesOpen] = useState(false);
  const [mobileCoursesOpen, setMobileCoursesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  // Time the dropdown was opened by hover, so the click that follows doesn't close it again.
  const hoverOpenedAt = useRef(0);

  useEffect(() => {
    const onScroll = () => setCondensed(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setCoursesOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Escape closes any open menu
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setCoursesOpen(false);
      setMobileOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      {/* Desktop floating pill nav */}
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        style={{ top: "var(--announcement-h, 0px)" }}
        className={cn(
          "fixed inset-x-0 z-50 mx-auto hidden items-center gap-8 border-b border-line bg-white/80 px-8 py-3.5 backdrop-blur-md shadow-[0_4px_24px_rgba(0,0,0,0.04)] lg:flex transition-all duration-300",
          condensed && "shadow-[0_4px_32px_rgba(0,0,0,0.08)]",
        )}
      >
        <div className="mx-auto flex max-w-[1400px] w-full items-center justify-between">
          <div className="flex items-center gap-10">
            <Link
              to="/"
              className="flex items-center gap-2.5 display text-xl tracking-tight text-paper group"
            >
              <img
                src={STUDIO.logo}
                alt={STUDIO.name}
                className="size-8 md:size-9 object-contain transition-transform duration-300 group-hover:scale-105"
              />
              <span>{STUDIO.name}</span>
            </Link>
            <nav className="flex items-center gap-7">
              {links.map((l) => (
                <Link
                  key={l.to}
                  to={l.to}
                  className="text-sm font-medium text-bone/80 transition-colors hover:text-paper"
                  activeProps={{ className: "text-paper" }}
                  activeOptions={{ exact: l.to === "/" }}
                >
                  {l.label}
                </Link>
              ))}
              {/* Courses dropdown */}
              <div className="relative" ref={dropdownRef}>
                <button
                  type="button"
                  aria-expanded={coursesOpen}
                  aria-haspopup="true"
                  onClick={() => {
                    if (Date.now() - hoverOpenedAt.current < 600) return;
                    setCoursesOpen((v) => !v);
                  }}
                  onMouseEnter={() => {
                    if (!coursesOpen) hoverOpenedAt.current = Date.now();
                    setCoursesOpen(true);
                  }}
                  className="flex items-center gap-1 text-sm font-medium text-bone/80 transition-colors hover:text-paper"
                  data-cursor="hover"
                >
                  Courses
                  <ChevronDown
                    className={cn(
                      "size-3.5 transition-transform duration-200",
                      coursesOpen && "rotate-180",
                    )}
                  />
                </button>
                <AnimatePresence>
                  {coursesOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.97 }}
                      transition={{ duration: 0.2 }}
                      onMouseLeave={() => setCoursesOpen(false)}
                      className="absolute left-1/2 top-full mt-3 -translate-x-1/2 w-[640px] max-h-[calc(100vh-7rem)] overflow-y-auto rounded-2xl border border-line bg-white p-6 shadow-2xl shadow-black/10"
                    >
                      <div className="grid grid-cols-2 gap-6">
                        {Object.entries(coursesByTrack).map(([track, trackCourses]) => (
                          <div key={track}>
                            <p className="eyebrow text-coral-text mb-3">{track}</p>
                            <ul className="space-y-1.5">
                              {trackCourses.map((c) => (
                                <li key={c.slug}>
                                  <Link
                                    to="/services/$slug"
                                    params={{ slug: c.slug }}
                                    onClick={() => setCoursesOpen(false)}
                                    className="group flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-bone/70 hover:bg-coral/5 hover:text-paper transition-colors"
                                  >
                                    <span className="flex-1">{c.name}</span>
                                    <span className="text-[10px] text-bone/40 group-hover:text-coral-text">
                                      {c.duration}
                                    </span>
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                      <div className="mt-5 pt-4 border-t border-line flex items-center justify-between">
                        <Link
                          to="/services"
                          onClick={() => setCoursesOpen(false)}
                          className="text-sm font-medium text-coral-text hover:text-coral-deep transition-colors"
                        >
                          View all programs →
                        </Link>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </nav>
          </div>

          <div className="flex items-center gap-5">
            <PillLink to="/contact" variant="red" className="!px-5 !py-2.5 text-xs">
              Book a free demo <ArrowUpRight className="size-4" />
            </PillLink>
          </div>
        </div>
      </motion.header>

      {/* Mobile nav header */}
      <header
        style={{ top: "var(--announcement-h, 0px)" }}
        className="fixed inset-x-0 z-50 flex h-16 items-center justify-between border-b border-line bg-white/90 px-5 backdrop-blur-md shadow-sm lg:hidden"
      >
        <Link
          to="/"
          className="flex items-center gap-2.5 display text-lg tracking-tight text-paper"
        >
          <img src={STUDIO.logo} alt={STUDIO.name} className="size-7 object-contain" />
          <span>{STUDIO.name}</span>
        </Link>
        <div className="flex items-center gap-3">
          <button
            type="button"
            className="text-paper"
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </header>

      {/* Mobile dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            style={{ top: "calc(var(--announcement-h, 0px) + 4rem)" }}
            className="fixed inset-x-0 z-40 overflow-hidden border-b border-line bg-white px-5 pb-6 lg:hidden max-h-[80vh] overflow-y-auto"
          >
            <nav className="flex flex-col gap-1 pt-4">
              {links.map((l) => (
                <Link
                  key={l.to}
                  to={l.to}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-4 py-3 text-lg font-medium text-paper hover:bg-ink-2 transition-colors"
                >
                  {l.label}
                </Link>
              ))}

              {/* Mobile courses accordion */}
              <button
                onClick={() => setMobileCoursesOpen((v) => !v)}
                className="flex items-center justify-between rounded-lg px-4 py-3 text-lg font-medium text-paper hover:bg-ink-2 transition-colors"
              >
                Courses
                <ChevronDown
                  className={cn(
                    "size-5 transition-transform duration-200",
                    mobileCoursesOpen && "rotate-180",
                  )}
                />
              </button>
              <AnimatePresence>
                {mobileCoursesOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="overflow-hidden"
                  >
                    <div className="pl-4 pb-2 space-y-3">
                      {Object.entries(coursesByTrack).map(([track, trackCourses]) => (
                        <div key={track}>
                          <p className="eyebrow text-coral-text mb-2 px-4">{track}</p>
                          {trackCourses.map((c) => (
                            <Link
                              key={c.slug}
                              to="/services/$slug"
                              params={{ slug: c.slug }}
                              onClick={() => {
                                setMobileOpen(false);
                                setMobileCoursesOpen(false);
                              }}
                              className="block rounded-lg px-4 py-2 text-sm text-bone/70 hover:bg-ink-2 hover:text-paper transition-colors"
                            >
                              {c.name}
                            </Link>
                          ))}
                        </div>
                      ))}
                      <Link
                        to="/services"
                        onClick={() => {
                          setMobileOpen(false);
                          setMobileCoursesOpen(false);
                        }}
                        className="block rounded-lg px-4 py-2 text-sm font-medium text-coral-text"
                      >
                        View all programs →
                      </Link>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </nav>

            <div className="mt-4 pt-4 border-t border-line">
              <PillLink to="/contact" variant="red" className="!w-full !justify-center !py-3.5">
                Book a free demo <ArrowUpRight className="size-4" />
              </PillLink>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
