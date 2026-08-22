import { Link } from "@tanstack/react-router";
import { Instagram, Linkedin, Youtube, ArrowRight } from "lucide-react";
import { courses, STUDIO } from "@/lib/site-data";
import { Eyebrow } from "./primitives";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/40 bg-white/30 backdrop-blur-3xl shadow-[0_-8px_32px_rgba(0,0,0,0.02)] px-5 pb-10 pt-20 md:px-10">
      <div className="mx-auto max-w-[1400px]">
        <div className="grid gap-14 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <div className="flex items-center gap-3">
              <img src="/logo.png" alt={STUDIO.name} className="h-12 w-auto object-contain" />
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-bone/60">
              A studio-run academy for ten creative crafts. Taught by people still doing the work.
            </p>
            <div className="mt-6 flex gap-4 text-bone/60">
              <a href="https://instagram.com" aria-label="Instagram" className="hover:text-warm">
                <Instagram className="size-5" />
              </a>
              <a href="https://linkedin.com" aria-label="LinkedIn" className="hover:text-warm">
                <Linkedin className="size-5" />
              </a>
              <a href="https://youtube.com" aria-label="YouTube" className="hover:text-warm">
                <Youtube className="size-5" />
              </a>
            </div>
          </div>

          <div>
            <Eyebrow tone="sage">Courses</Eyebrow>
            <ul className="mt-5 space-y-2.5">
              {courses.slice(0, 6).map((c) => (
                <li key={c.slug}>
                  <Link
                    to="/services/$slug"
                    params={{ slug: c.slug }}
                    className="text-sm text-bone/70 hover:text-paper"
                  >
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <Eyebrow tone="sage">Company</Eyebrow>
            <ul className="mt-5 space-y-2.5">
              {[
                { to: "/about", label: "About" },
                { to: "/portfolio", label: "Portfolio" },
                { to: "/services", label: "All programs" },
                { to: "/contact", label: "Contact" },
              ].map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="text-sm text-bone/70 hover:text-paper">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <Eyebrow tone="sage">Newsletter</Eyebrow>
            <p className="mt-5 text-sm text-bone/60">
              One email a month: student work, open seats, nothing else.
            </p>
            <form
              className="mt-4 flex items-center gap-2 border-b border-line pb-2"
              onSubmit={(e) => e.preventDefault()}
            >
              <input
                type="email"
                required
                placeholder="you@email.com"
                className="w-full bg-transparent text-sm text-paper outline-none placeholder:text-bone/35"
              />
              <button aria-label="Subscribe" className="text-warm">
                <ArrowRight className="size-4" />
              </button>
            </form>
            <p className="mt-6 text-xs leading-relaxed text-bone/45">
              {STUDIO.address}
              <br />
              {STUDIO.email}
            </p>
          </div>
        </div>

        <div className="mt-16 flex flex-col justify-between gap-3 border-t border-line pt-6 text-xs text-bone/40 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {STUDIO.name}. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="/privacy" className="hover:text-bone">
              Privacy
            </a>
            <a href="/terms" className="hover:text-bone">
              Terms
            </a>
            <a href="/refunds" className="hover:text-bone">
              Refund policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
