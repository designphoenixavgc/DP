import { readFileSync } from "node:fs";
import { defineConfig } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import tsconfigPaths from "vite-tsconfig-paths";

// The build saves every page as an HTML file in dist/client, so any web host can serve the site.
// Pages without a $slug are found automatically; the rest are listed here.
function slugsIn(file: string, pattern: RegExp) {
  const source = readFileSync(new URL(file, import.meta.url), "utf8");
  const slugs = [...source.matchAll(pattern)].map((m) => m[1]);
  if (slugs.length === 0) throw new Error(`No page addresses found in ${file}`);
  return slugs;
}

const courses = slugsIn("./src/lib/studio.ts", /^ {4}slug: "([^"]+)"/gm);
const pages = ["services", "syllabus", "portfolio"].flatMap((section) =>
  courses.map((slug) => ({ path: `/${section}/${slug}` })),
);

export default defineConfig({
  plugins: [
    tanstackStart({
      server: { entry: "server" },
      pages,
      // crawlLinks must stay off: it would re-save the syllabus PDFs as text and break them.
      prerender: { enabled: true, crawlLinks: false, failOnError: true },
      // 404.html: hosts show this for unknown addresses, and the app then shows "Page not found".
      // maskPath needs the marker: a plain "/" would replace the real home page in the build.
      spa: { enabled: true, maskPath: "/?not-found", prerender: { outputPath: "/404" } },
    }),
    react(),
    tailwindcss(),
    tsconfigPaths(),
  ],
});
