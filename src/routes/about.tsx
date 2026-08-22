import { createFileRoute } from "@tanstack/react-router";
import { STUDIO, values, timeline } from "@/lib/site-data";
import { SiteNav } from "@/components/site/nav";
import { SectionHeading, Eyebrow } from "@/components/site/primitives";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About the Studio — DesignPhoenix" },
      {
        name: "description",
        content: "A working animation and design studio that teaches on its own floor.",
      },
      { property: "og:title", content: "About the Studio — DesignPhoenix" },
      { property: "og:description", content: "A working studio that teaches on its own floor." },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <div className="min-h-screen bg-ink">
      <SiteNav />
      <main className="mx-auto max-w-[1000px] px-5 pb-24 pt-36 md:px-10">
        <Eyebrow tone="sage">Studio</Eyebrow>
        <SectionHeading className="mt-4">{STUDIO.name}</SectionHeading>
        <p className="mt-5 max-w-2xl text-lg text-bone/70">
          {STUDIO.tagline}. We teach in the same rooms we ship client work from — critique happens
          over the shoulder, not over a forum thread.
        </p>

        <ul className="mt-14 grid gap-6 md:grid-cols-2">
          {values.map((v) => (
            <li key={v.title} className="hairline rounded-lg p-6">
              <p className="text-lg text-paper">{v.title}</p>
              <p className="mt-2 text-sm text-bone/60">{v.body}</p>
            </li>
          ))}
        </ul>

        <ol className="mt-16 space-y-5 border-l border-line pl-6">
          {timeline.map((t) => (
            <li key={t.year}>
              <p className="eyebrow text-warm">{t.year}</p>
              <p className="mt-1 text-sm text-bone/70">{t.event}</p>
            </li>
          ))}
        </ol>
      </main>
    </div>
  );
}
