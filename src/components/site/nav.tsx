import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { STUDIO } from "@/lib/site-data";
import { PillLink } from "./primitives";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "motion/react";

const links = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/portfolio", label: "Portfolio" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteNav() {
  const [condensed, setCondensed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setCondensed(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Desktop floating pill nav */}
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="fixed inset-x-0 top-6 z-50 mx-auto hidden max-w-fit items-center gap-10 rounded-full border border-line bg-white/40 px-8 py-4 backdrop-blur-2xl border-white/60 shadow-[0_4px_24px_rgba(0,0,0,0.02)] lg:flex"
      >
        <Link to="/" className="flex items-center gap-2 display text-xl tracking-tight text-paper">
          <img src="/logo.png" alt={STUDIO.name} className="h-8 w-auto object-contain" />
        </Link>
        <nav className="flex items-center gap-8">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="text-sm font-medium text-bone transition-colors hover:text-paper"
              activeProps={{ className: "text-paper" }}
              activeOptions={{ exact: l.to === "/" }}
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <PillLink to="/services" variant="primary" className="!px-5 !py-2.5 text-xs">
          Explore <ArrowUpRight className="size-4" />
        </PillLink>
      </motion.header>

      {/* Mobile nav header */}
      <header className="fixed inset-x-0 top-0 z-50 flex h-20 items-center justify-between border-b border-line bg-white/40 px-5 backdrop-blur-2xl border-white/60 shadow-[0_4px_24px_rgba(0,0,0,0.02)] lg:hidden">
        <Link to="/" className="flex items-center gap-2 display text-xl tracking-tight text-paper">
          <img src="/logo.png" alt={STUDIO.name} className="h-8 w-auto object-contain" />
        </Link>
        <button
          className="text-paper"
          aria-label="Toggle menu"
          onClick={() => setMobileOpen((v) => !v)}
        >
          {mobileOpen ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </header>

      {/* Mobile dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-x-0 top-20 z-40 overflow-hidden border-b border-line bg-ink px-5 pb-6 lg:hidden"
          >
            <nav className="flex flex-col gap-6 pt-6">
              {links.map((l) => (
                <Link
                  key={l.to}
                  to={l.to}
                  onClick={() => setMobileOpen(false)}
                  className="display text-4xl text-paper"
                >
                  {l.label}
                </Link>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
