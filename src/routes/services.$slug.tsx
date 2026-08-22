import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { caseStudies, courses } from "@/lib/site-data";
import { Accent, Eyebrow, PillLink, Reveal, SectionHeading } from "@/components/site/primitives";

export const Route = createFileRoute("/services/$slug")({
  loader: ({ params }) => {
    const course = courses.find((c) => c.slug === params.slug);
    if (!course) throw notFound();
    return { course };
  },
  head: ({ params, loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Program not found" }, { name: "robots", content: "noindex" }] };
    }
    const { course } = loaderData;
    const url = `https://craft-ship-studio.app/services/${params.slug}`;
    return {
      meta: [
        { title: `${course.name} — DesignPhoenix Academy` },
        { name: "description", content: course.promise },
        { property: "og:title", content: `${course.name} — DesignPhoenix Academy` },
        { property: "og:description", content: course.promise },
        { property: "og:type", content: "article" },
        { property: "og:url", content: url },
      ],
      links: [{ rel: "canonical", href: url }],
    };
  },
  component: CoursePage,
});

function CoursePage() {
  const { course } = Route.useLoaderData();
  const related = caseStudies.filter((c) => c.courseSlug === course.slug);

  return (
    <main className="pt-32 md:pt-40">
      <section className="mx-auto grid max-w-[1400px] gap-12 px-5 md:px-10 lg:grid-cols-[1.1fr_0.9fr]">
        <Reveal>
          <Eyebrow tone="warm">{course.track}</Eyebrow>
          <SectionHeading className="mt-6">{course.name}</SectionHeading>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-bone/65">{course.promise}</p>
          <dl className="mt-10 grid max-w-lg grid-cols-2 gap-px border border-line bg-line sm:grid-cols-4">
            {[
              ["Length", course.duration],
              ["Format", course.format],
              ["Fee", course.price],
              ["Next batch", course.nextBatch],
            ].map(([k, v]) => (
              <div key={k} className="bg-ink p-4">
                <dt className="eyebrow text-bone/45">{k}</dt>
                <dd className="mt-2 text-sm text-paper">{v}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-10 flex flex-wrap gap-3">
            {course.tools.map((t) => (
              <span key={t} className="hairline rounded-full px-4 py-1.5 text-xs text-bone/60">
                {t}
              </span>
            ))}
          </div>
        </Reveal>

        <Reveal delay={120}>
          <img
            src={course.image}
            alt={`${course.name} student work`}
            className="aspect-[4/5] w-full rounded-[24px] object-cover"
          />
        </Reveal>
      </section>

      <section className="mx-auto max-w-[1400px] px-5 py-24 md:px-10">
        <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal>
            <Eyebrow index="01" tone="sage">
              Curriculum
            </Eyebrow>
            <SectionHeading className="mt-6 text-4xl">
              Week by <Accent>week.</Accent>
            </SectionHeading>
          </Reveal>
          <ol className="divide-y divide-line border-y border-line">
            {course.modules.map((m, i) => (
              <Reveal as="li" key={m.week} delay={i * 60} className="flex gap-6 py-7">
                <span className="eyebrow w-24 shrink-0 pt-1 text-warm">{m.week}</span>
                <span>
                  <span className="block text-lg text-paper">{m.title}</span>
                  <span className="mt-1 block text-sm leading-relaxed text-bone/55">{m.body}</span>
                </span>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-y border-line bg-ink-2/40 px-5 py-20 md:px-10">
        <div className="mx-auto grid max-w-[1400px] gap-12 lg:grid-cols-2">
          <Reveal>
            <Eyebrow index="02" tone="sage">
              What you leave with
            </Eyebrow>
            <ul className="mt-8 space-y-4">
              {course.builds.map((b) => (
                <li key={b} className="flex items-start gap-4 text-lg text-paper">
                  <span className="mt-3 size-1.5 shrink-0 rounded-full bg-warm" />
                  {b}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={100}>
            <Eyebrow index="03" tone="sage">
              Who teaches it
            </Eyebrow>
            <p className="display mt-8 text-4xl text-paper">{course.instructor.name}</p>
            <p className="mt-2 text-sm text-warm">{course.instructor.credit}</p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-bone/55">
              {course.instructor.stat}
            </p>
          </Reveal>
        </div>
      </section>

      {related.length > 0 ? (
        <section className="mx-auto max-w-[1400px] px-5 py-24 md:px-10">
          <Eyebrow index="04" tone="sage">
            From this program
          </Eyebrow>
          <ul className="mt-10 grid gap-5 md:grid-cols-3">
            {related.map((cs) => (
              <li key={cs.slug}>
                <Link
                  to="/portfolio/$slug"
                  params={{ slug: cs.slug }}
                  className="group block overflow-hidden rounded-[24px]"
                >
                  <img
                    src={cs.image}
                    alt={cs.title}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <p className="mt-4 text-lg text-paper">{cs.title}</p>
                  <p className="text-xs text-bone/50">{cs.student}</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <section className="mx-auto max-w-[1400px] px-5 pb-32 text-center md:px-10">
        <SectionHeading className="mx-auto max-w-[16ch] text-5xl">
          Next batch starts <Accent>{course.nextBatch}.</Accent>
        </SectionHeading>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <PillLink to="/contact">
            Apply or ask <ArrowUpRight className="size-4" />
          </PillLink>
          <PillLink to="/services" variant="ghost">
            All programs
          </PillLink>
        </div>
      </section>
    </main>
  );
}
