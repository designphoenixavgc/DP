import { createFileRoute, notFound } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { caseStudies, courses } from "@/lib/site-data";
import { Accent, Eyebrow, PillLink, Reveal, SectionHeading } from "@/components/site/primitives";

export const Route = createFileRoute("/portfolio/$slug")({
  loader: ({ params }) => {
    const study = caseStudies.find((c) => c.slug === params.slug);
    if (!study) throw notFound();
    return { study };
  },
  head: ({ params, loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Case study not found" }, { name: "robots", content: "noindex" }] };
    }
    const { study } = loaderData;
    const url = `https://craft-ship-studio.app/portfolio/${params.slug}`;
    return {
      meta: [
        { title: `${study.title} — DesignPhoenix Student Work` },
        { name: "description", content: study.brief },
        { property: "og:title", content: `${study.title} — DesignPhoenix Student Work` },
        { property: "og:description", content: study.brief },
        { property: "og:type", content: "article" },
        { property: "og:url", content: url },
      ],
      links: [{ rel: "canonical", href: url }],
    };
  },
  component: CaseStudyPage,
});

function CaseStudyPage() {
  const { study } = Route.useLoaderData();
  const course = courses.find((c) => c.slug === study.courseSlug);

  return (
    <main className="pt-32 md:pt-40">
      <section className="mx-auto max-w-[1400px] px-5 md:px-10">
        <Reveal>
          <Eyebrow tone="warm">{study.discipline}</Eyebrow>
          <SectionHeading className="mt-6 max-w-[16ch]">{study.title}</SectionHeading>
          <p className="mt-5 text-sm text-bone/50">By {study.student}</p>
        </Reveal>
        <Reveal delay={120}>
          <img
            src={study.image}
            alt={study.title}
            className="mt-12 aspect-[16/9] w-full rounded-[24px] object-cover"
          />
        </Reveal>
      </section>

      <section className="mx-auto grid max-w-[1400px] gap-12 px-5 py-20 md:px-10 lg:grid-cols-[0.7fr_1.3fr]">
        <Reveal>
          <Eyebrow index="01" tone="sage">
            The brief
          </Eyebrow>
        </Reveal>
        <Reveal delay={80}>
          <p className="display text-[clamp(1.6rem,3vw,2.4rem)] font-light leading-tight text-paper">
            {study.brief}
          </p>
        </Reveal>
      </section>

      <section className="mx-auto max-w-[1400px] px-5 pb-20 md:px-10">
        <Eyebrow index="02" tone="sage">
          Process
        </Eyebrow>
        <div className="mt-10 space-y-16">
          {study.process.map((p, i) => (
            <Reveal
              key={p.caption}
              className={
                "grid gap-6 md:grid-cols-2 md:items-center " +
                (i % 2 ? "md:[&>figcaption]:order-first" : "")
              }
            >
              <figure>
                <img
                  src={p.image}
                  alt={p.caption}
                  loading="lazy"
                  className="aspect-[4/3] w-full rounded-[24px] object-cover"
                />
              </figure>
              <p className="max-w-sm text-lg leading-relaxed text-bone/65">
                <span className="mr-3 text-warm">{String(i + 1).padStart(2, "0")}</span>
                {p.caption}
              </p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-y border-line bg-ink-2/40 px-5 py-20 md:px-10">
        <div className="mx-auto max-w-[1400px]">
          <Eyebrow index="03" tone="sage">
            The result
          </Eyebrow>
          <p className="display mt-8 max-w-3xl text-[clamp(1.8rem,4vw,3rem)] font-light leading-tight text-paper">
            {study.result}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-5 py-28 text-center md:px-10">
        <SectionHeading className="mx-auto max-w-[18ch] text-5xl">
          Built in <Accent>{course?.name ?? study.discipline}.</Accent>
        </SectionHeading>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          {course ? (
            <PillLink to="/services/$slug" params={{ slug: course.slug }}>
              See the program <ArrowUpRight className="size-4" />
            </PillLink>
          ) : null}
          <PillLink to="/portfolio" variant="ghost">
            More work
          </PillLink>
        </div>
      </section>
    </main>
  );
}
