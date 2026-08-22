import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { courses, tracks, tools, type Track } from "@/lib/site-data";
import { Accent, Eyebrow, Marquee, Reveal, SectionHeading } from "@/components/site/primitives";

export const Route = createFileRoute("/services/")({
  head: () => ({
    meta: [
      { title: "Programs — DesignPhoenix Academy" },
      {
        name: "description",
        content:
          "Ten studio-run creative programs: animation, VFX, jewellery CAD, UI/UX, motion, game dev and more. Cohorts capped at fourteen.",
      },
      { property: "og:title", content: "Programs — DesignPhoenix Academy" },
      {
        property: "og:description",
        content: "Ten studio-run creative programs, taught by working professionals.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://craft-ship-studio.app/services" },
    ],
    links: [{ rel: "canonical", href: "https://craft-ship-studio.app/services" }],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  const [active, setActive] = useState<"All" | Track>("All");
  const list = active === "All" ? courses : courses.filter((c) => c.track === active);

  return (
    <main className="pt-32 md:pt-40">
      <section className="mx-auto max-w-[1400px] px-5 md:px-10">
        <Reveal>
          <Eyebrow index="01" tone="sage">
            Programs
          </Eyebrow>
          <SectionHeading className="mt-6 max-w-[16ch]">
            Ten crafts. <Accent>One floor.</Accent>
          </SectionHeading>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-bone/65">
            Every program is built backwards from a portfolio piece. You finish with work, not a
            certificate.
          </p>
        </Reveal>

        <div className="no-scrollbar mt-12 flex gap-2 overflow-x-auto pb-2">
          {tracks.map((t) => (
            <button
              key={t}
              onClick={() => setActive(t)}
              data-cursor="hover"
              className={
                "shrink-0 rounded-full border px-5 py-2 text-xs transition-colors " +
                (active === t
                  ? "border-warm bg-warm text-ink"
                  : "border-line text-bone/60 hover:text-paper")
              }
            >
              {t}
            </button>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-14 max-w-[1400px] px-5 md:px-10">
        <ul className="grid gap-px overflow-hidden border border-line bg-line md:grid-cols-2 xl:grid-cols-3">
          {list.map((c, i) => (
            <Reveal as="li" key={c.slug} delay={(i % 3) * 80} className="bg-ink">
              <Link
                to="/services/$slug"
                params={{ slug: c.slug }}
                className="group flex h-full flex-col"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={c.image}
                    alt={`${c.name} program work`}
                    loading="lazy"
                    className="size-full object-cover grayscale transition-[transform,filter] duration-700 ease-out group-hover:scale-[1.04] group-hover:grayscale-0"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-ink/80 px-3 py-1 text-[11px] uppercase tracking-[0.12em] text-bone/80">
                    {c.track}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-start justify-between gap-4">
                    <h2 className="display text-2xl text-paper">{c.name}</h2>
                    <ArrowUpRight className="size-5 shrink-0 text-warm transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-bone/60">{c.hook}</p>
                  <div className="mt-6 flex flex-wrap gap-x-4 gap-y-1 border-t border-line pt-4 text-xs text-bone/45">
                    <span>{c.duration}</span>
                    <span>{c.format}</span>
                    <span className="text-warm">{c.price}</span>
                    <span className="ml-auto">Next: {c.nextBatch}</span>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </ul>
      </section>

      <section className="mt-24 border-y border-line py-6">
        <Marquee items={tools} />
      </section>
    </main>
  );
}
