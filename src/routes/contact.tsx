import { createFileRoute } from "@tanstack/react-router";
import { STUDIO } from "@/lib/site-data";
import { SiteNav } from "@/components/site/nav";
import { SectionHeading, Eyebrow, PillButton } from "@/components/site/primitives";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Visit or Apply — DesignPhoenix Academy" },
      {
        name: "description",
        content: "Book a studio visit, ask about a cohort, or start an application.",
      },
      { property: "og:title", content: "Visit or Apply — DesignPhoenix Academy" },
      { property: "og:description", content: "Book a studio visit or start an application." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <div className="min-h-screen bg-ink">
      <SiteNav />
      <main className="mx-auto max-w-[1000px] px-5 pb-24 pt-36 md:px-10">
        <Eyebrow tone="sage">Contact</Eyebrow>
        <SectionHeading className="mt-4">Come see the floor.</SectionHeading>

        <div className="mt-12 grid gap-12 md:grid-cols-2">
          <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
            {["Name", "Email", "Interested in"].map((label) => (
              <label key={label} className="block">
                <span className="eyebrow text-bone/60">{label}</span>
                <input
                  required
                  className="mt-2 w-full border-b border-line bg-transparent pb-2 text-paper outline-none"
                />
              </label>
            ))}
            <label className="block">
              <span className="eyebrow text-bone/60">Message</span>
              <textarea
                rows={4}
                className="mt-2 w-full border-b border-line bg-transparent pb-2 text-paper outline-none"
              />
            </label>
            <PillButton type="submit">Send it</PillButton>
          </form>

          <div className="text-sm leading-relaxed text-bone/60">
            <p>{STUDIO.address}</p>
            <p className="mt-4">{STUDIO.email}</p>
            <p className="mt-1">{STUDIO.phone}</p>
          </div>
        </div>
      </main>
    </div>
  );
}
