import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

import {
  images,
  caseStudies,
  courses,
  partners,
  stats,
  testimonials,
  values,
} from "@/lib/site-data";
import {
  Accent,
  CountUp,
  Eyebrow,
  Marquee,
  PillLink,
  Reveal,
  SectionHeading,
} from "@/components/site/primitives";
import { motion } from "motion/react";

const featured = courses.slice(0, 5);
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: `DesignPhoenix — Creative Arts Academy in Mumbai` },
      {
        name: "description",
        content:
          "A working studio that teaches. Ten creative disciplines, cohorts of fourteen, mentors still shipping client work. You leave with a portfolio.",
      },
      { property: "og:title", content: "DesignPhoenix — Creative Arts Academy" },
      {
        property: "og:description",
        content: "Ten creative disciplines taught on a working studio floor in Mumbai.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://craft-ship-studio.app/" },
    ],
    links: [{ rel: "canonical", href: "https://craft-ship-studio.app/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "EducationalOrganization",
          name: "DesignPhoenix",
          url: "https://craft-ship-studio.app/",
          address: {
            "@type": "PostalAddress",
            streetAddress: "3rd Floor, Kamala Mills, Lower Parel",
            addressLocality: "Mumbai",
            postalCode: "400013",
            addressCountry: "IN",
          },
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="pb-32 overflow-x-hidden">
      {/* ---------- Hero ---------- */}
      <section className="relative min-h-screen px-5 pt-36 md:px-10 flex flex-col justify-center bg-ink">
        <div className="mx-auto max-w-[1400px] w-full grid gap-16 lg:grid-cols-2 items-center">
          <div className="z-10">
            <Reveal>
              <Eyebrow tone="warm" className="opacity-70">
                Mumbai · Est 2014
              </Eyebrow>
            </Reveal>
            <Reveal delay={100}>
              <h1 className="display mt-10 text-[clamp(3.5rem,8vw,8rem)] text-paper tracking-tighter leading-[0.9]">
                Creative <br />
                <span className="text-paper/40 italic">mastery</span> <br />
                at scale.
              </h1>
            </Reveal>
            <Reveal delay={200}>
              <p className="mt-8 max-w-md text-lg text-bone/60 leading-relaxed font-light">
                Ten creative disciplines, taught by industry pros shipping client work today. Small
                cohorts, studio pressure, real portfolios.
              </p>
            </Reveal>
            <Reveal delay={300}>
              <div className="mt-12 flex flex-wrap items-center gap-6">
                <PillLink to="/services">
                  Explore programs <ArrowUpRight className="size-4" />
                </PillLink>
                <Link
                  to="/portfolio"
                  className="text-sm font-medium text-bone hover:text-paper transition-colors underline-offset-4 hover:underline"
                >
                  View student work
                </Link>
              </div>
            </Reveal>
          </div>
          <Reveal delay={200} className="relative w-full h-[60vh] lg:h-[80vh]">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="relative size-full overflow-hidden rounded-[24px] lg:rounded-[40px]"
            >
              <motion.img
                src={images.studioCritique}
                alt="Students in a critique session"
                className="size-full object-cover"
                initial={{ scale: 1.1 }}
                animate={{ scale: 1.05 }}
                transition={{ duration: 10, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
              />
              <div className="absolute inset-0 bg-ink/10 mix-blend-overlay"></div>
            </motion.div>

            <motion.div
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.8, ease: "easeOut" }}
              className="absolute -bottom-8 -left-8 hidden lg:flex flex-col justify-center rounded-[24px] border border-line bg-white/40 backdrop-blur-2xl border-white/60 p-8 shadow-[0_8px_32px_rgba(0,163,255,0.05)] w-64"
            >
              <p className="display text-6xl text-paper">
                <CountUp value={14} />
              </p>
              <p className="mt-2 text-sm leading-relaxed text-bone/60">
                Seats per cohort. Strict limit to preserve critique quality.
              </p>
            </motion.div>
          </Reveal>
        </div>
      </section>

      {/* ---------- Partners marquee ---------- */}
      <section className="mt-12 md:mt-0 py-10">
        <Marquee items={partners} />
      </section>

      {/* ---------- Programs / Bento Grid ---------- */}
      <section className="mx-auto max-w-[1400px] px-5 py-32 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <Reveal>
            <Eyebrow tone="warm" className="opacity-70 mb-4">
              Programs
            </Eyebrow>
            <SectionHeading className="max-w-[14ch]">
              Industry-Ready <Accent>Programs</Accent>
            </SectionHeading>
          </Reveal>
          <Reveal delay={100}>
            <PillLink to="/services" variant="ghost">
              All ten programs <ArrowUpRight className="size-4" />
            </PillLink>
          </Reveal>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 auto-rows-[400px]">
          {featured.map((c, i) => (
            <Reveal
              as={motion.div}
              whileHover={{ y: -8, scale: 1.01 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              key={c.slug}
              delay={(i % 3) * 100}
              className={`group relative overflow-hidden rounded-[24px] bg-white/40 backdrop-blur-xl border border-white/50 p-8 shadow-xl shadow-black/[0.02] flex flex-col justify-between transition-colors hover:border-paper/30 ${i === 0 ? "lg:col-span-2" : ""}`}
            >
              <Link
                to="/services/$slug"
                params={{ slug: c.slug }}
                className="absolute inset-0 z-10"
              />

              <div className="relative z-20">
                <span className="inline-block px-3 py-1 text-xs font-medium border border-line rounded-full text-paper/60 mb-6 group-hover:border-paper/30 transition-colors">
                  {c.track}
                </span>
                <h3 className="display text-4xl lg:text-5xl text-paper">{c.name}</h3>
                <p className="mt-4 text-bone/60 max-w-md font-light leading-relaxed">{c.hook}</p>
              </div>

              <div className="relative z-20 flex items-center justify-between pt-6 border-t border-line/50">
                <span className="text-xs font-medium text-bone/50 tracking-wider uppercase">
                  {c.duration} · {c.price}
                </span>
                <div className="size-10 rounded-full border border-line flex items-center justify-center bg-ink group-hover:bg-paper group-hover:text-ink transition-all duration-300 transform group-hover:scale-110">
                  <ArrowUpRight className="size-4" />
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------- Featured work ---------- */}
      <section className="px-5 py-32 md:px-10 bg-ink-2">
        <div className="mx-auto max-w-[1400px]">
          <div className="text-center mb-20 flex flex-col items-center">
            <Reveal>
              <Eyebrow tone="warm" className="opacity-70 mb-4 justify-center">
                Student work
              </Eyebrow>
              <SectionHeading className="mx-auto">
                The proof is the <Accent>portfolio</Accent>
              </SectionHeading>
            </Reveal>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {caseStudies.slice(0, 3).map((cs, i) => (
              <Reveal as={motion.div} key={cs.slug} whileHover={{ y: -8, scale: 1.01 }} transition={{ duration: 0.4, ease: "easeOut" }} delay={i * 100}>
                <Link
                  to="/portfolio/$slug"
                  params={{ slug: cs.slug }}
                  className="group relative block aspect-[3/4] overflow-hidden rounded-[24px]"
                >
                  <img
                    src={cs.image}
                    alt={`${cs.title} — ${cs.discipline}`}
                    loading="lazy"
                    className="size-full object-cover transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-500" />

                  <div className="absolute inset-x-0 bottom-0 p-8 flex flex-col justify-end translate-y-4 group-hover:translate-y-0 transition-transform duration-500 ease-out">
                    <span className="text-xs font-medium tracking-widest text-paper/60 uppercase mb-3 block">
                      {cs.discipline}
                    </span>
                    <span className="display text-3xl text-paper">{cs.title}</span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Values ---------- */}
      <section className="mx-auto max-w-[1400px] px-5 py-32 md:px-10">
        <div className="grid gap-16 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal>
            <div className="sticky top-40">
              <Eyebrow tone="warm" className="opacity-70 mb-4">
                About DesignPhoenix
              </Eyebrow>
              <SectionHeading>
                Building Creative<br />Careers <Accent>Since 2020.</Accent>
              </SectionHeading>
            </div>
          </Reveal>
          <ul className="flex flex-col border-t border-line">
            {values.map((v, i) => (
              <Reveal
                as="li"
                key={v.title}
                delay={i * 100}
                className="flex gap-8 py-10 border-b border-line group"
              >
                <span className="display text-3xl text-paper/20 group-hover:text-paper/40 transition-colors">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h4 className="display text-3xl text-paper">{v.title}</h4>
                  <p className="mt-4 text-lg text-bone/60 font-light leading-relaxed max-w-xl">
                    {v.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- CTA ---------- */}
      <section className="px-5 py-40 text-center md:px-10 border-t border-line">
        <div className="mx-auto max-w-[1400px]">
          <Reveal>
            <SectionHeading className="mx-auto max-w-[16ch] text-[clamp(3rem,8vw,7rem)]">
              Ready to start your <Accent>creative journey?</Accent>
            </SectionHeading>
            <p className="mx-auto mt-8 max-w-lg text-xl text-bone/60 font-light">
              Join 5000+ students who transformed their careers with our industry-aligned programs.
            </p>
            <div className="mt-14 flex flex-wrap justify-center gap-6">
              <PillLink to="/contact" className="!px-8 !py-4 text-base">
                Get Started Today
              </PillLink>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
