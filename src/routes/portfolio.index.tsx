import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { caseStudies } from "@/lib/site-data";
import { Accent, Eyebrow, Reveal, SectionHeading } from "@/components/site/primitives";

export const Route = createFileRoute("/portfolio/")({
  head: () => ({
    meta: [
      { title: "Student Work — DesignPhoenix Academy" },
      {
        name: "description",
        content:
          "Eight case studies from the studio floor: the brief, the messy middle, and what the work went on to do.",
      },
      { property: "og:title", content: "Student Work — DesignPhoenix Academy" },
      {
        property: "og:description",
        content: "Case studies from the studio floor: brief, process, result.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://craft-ship-studio.app/portfolio" },
    ],
    links: [{ rel: "canonical", href: "https://craft-ship-studio.app/portfolio" }],
  }),
  component: PortfolioPage,
});

const disciplines = ["All", ...Array.from(new Set(caseStudies.map((c) => c.discipline)))];

function PortfolioPage() {
  const [active, setActive] = useState("All");
  const list = active === "All" ? caseStudies : caseStudies.filter((c) => c.discipline === active);

  return (
    <main className="pt-32 md:pt-40">
      <section className="mx-auto max-w-[1400px] px-5 md:px-10">
        <Reveal>
          <Eyebrow index="02" tone="sage">
            Student work
          </Eyebrow>
          <SectionHeading className="mt-6 max-w-[18ch]">
            Made here. <Accent>Shipped elsewhere.</Accent>
          </SectionHeading>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-bone/65">
            No mood boards, no mock-ups of mock-ups. Each of these went through critique, revision,
            and a real deadline.
          </p>
        </Reveal>

        <div className="no-scrollbar mt-12 flex gap-2 overflow-x-auto pb-2">
          {disciplines.map((d) => (
            <button
              key={d}
              onClick={() => setActive(d)}
              data-cursor="hover"
              className={
                "shrink-0 rounded-full border px-5 py-2 text-xs transition-colors " +
                (active === d
                  ? "border-warm bg-warm text-ink"
                  : "border-line text-bone/60 hover:text-paper")
              }
            >
              {d}
            </button>
          ))}
        </div>

        <ul className="mt-14 grid auto-rows-[220px] grid-cols-1 gap-5 pb-28 md:grid-cols-3">
          {list.map((cs, i) => (
            <Reveal
              as="li"
              key={cs.slug}
              delay={(i % 3) * 80}
              className={
                cs.span === "tall" ? "md:row-span-2" : cs.span === "wide" ? "md:col-span-2" : ""
              }
            >
              <Link
                to="/portfolio/$slug"
                params={{ slug: cs.slug }}
                className="group relative block size-full overflow-hidden rounded-[24px]"
              >
                <img
                  src={cs.image}
                  alt={`${cs.title} — ${cs.discipline} case study`}
                  loading="lazy"
                  className="size-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-105"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-ink via-ink/25 to-transparent opacity-85 transition-opacity duration-500 group-hover:opacity-95" />
                <span className="absolute inset-x-0 bottom-0 p-6">
                  <span className="eyebrow block text-warm">{cs.discipline}</span>
                  <span className="display mt-2 block text-2xl text-paper">{cs.title}</span>
                  <span className="mt-1 block text-xs text-bone/55">{cs.student}</span>
                </span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </section>
    </main>
  );
}
