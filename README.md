# Creative Craft Studio

[Studio Name] — Creative EdTech Website Design & Development Brief

(Build-Ready Prompt — hand this directly to a designer, developer, or AI site builder like Framer AI / v0 / Cursor)

Read this first: The goal is a site that feels like it belongs to a boutique animation/design studio that also runs an academy — NOT a templated ed-tech SaaS product. If at any point a section starts to look like a generic "Learn X Today" course-marketplace page, stop and make it weirder, more editorial, more tactile. Every instruction below exists to prevent that default outcome.

1. Project Summary

Build a multi-page marketing website for a creative-skills EdTech platform teaching: Animation, VFX, UI/UX Design, Video Editing, Jewellery CAD, AR/VR, Game Design & Development, Graphic Design, Motion Graphics, and Digital Marketing.

This is not a generic "tech bootcamp" site with neon gradients, glowing blobs, and stock-photo hero shots. The brand should feel like a design studio that happens to teach, not an ed-tech SaaS dashboard. Think: a fusion of an animation studio's showreel energy, a design agency's typographic confidence, and a course platform's clarity of structure.

Reference sites (for interaction/structure patterns only — not visual style):

https://educore-oma.framer.website/ — course-site structure: sticky nav, curriculum accordion, step-based journey, tiered pricing, instructor bio, FAQ, repeating CTA

https://makro.framer.website/ — scroll-pinned product storytelling, floating card mockups with depth/parallax, eyebrow-label + heading rhythm, metric-backed testimonials

https://cohestra.framer.media/ — agency-grade kinetic typography, negative space, grain/texture, magnetic cursor interactions, hover-reveal project cards

2. Design Direction — Exact Specs (explicitly NOT neon/generic SaaS)

Mood: Editorial, tactile, confident, "creative studio" — not "startup dashboard." Reference the feel of Cohestra (space, kinetic type, grain) fused with the layout logic of Educore/Makro (clear sections, working CTAs, real content hierarchy) — but with the color/texture direction below, never SaaS-blue or neon.

Color system (pick this palette, don't invent a bluish SaaS one)

Token Hex Use --ink #0E0D0C Primary background (near-black, warm not cool) --paper #F5F1EA Light section backgrounds, cards on dark --accent-warm #FF5A1F or #E8641A (burnt orange/terracotta) Primary CTA, highlight words, active states --accent-bone #D8CFC0 Muted text on dark, secondary borders --accent-cool #5B6E63 or #41506B (dusty sage / muted indigo) Tags, links, small accents only — used sparingly, <10% of any screen --line rgba(245,241,234,0.12) Hairline dividers on dark sections

Never use: purple-to-blue gradients, cyan glow, glassmorphism blur panels, neon pink/green, default Tailwind indigo-500/violet-500 combos.

Typography

Display/headline font: a high-contrast serif with personality for big kinetic headlines — e.g. Fraunces, Canela, or PP Editorial New (fallback: Georgia). Used at 72–160px on desktop hero, always tight line-height (0.95–1.0), often mixing weights/italics within one headline for emphasis (like Cohestra's mixed-weight kinetic type).

Body/UI font: a clean grotesk — Neue Montreal, General Sans, or Inter — for body copy, nav, buttons, cards.

Accent/label font: the same grotesk in uppercase, letter-spaced 0.12em, small size (12–13px) for "eyebrow" tags above headings (e.g. "① WHAT WE TEACH", "SERVICES / 02").

Rule: every section heading gets one deliberate typographic quirk — an italicized word, a struck-through word, a word in the accent color, or a word replaced by an inline icon/image (e.g. "Build your reel." with "reel" in terracotta italic).

Texture & imagery

Add a subtle film-grain/noise overlay (3–5% opacity) across the whole site — this alone kills the "generic SaaS" feel.

No glossy card shadows/blur — use flat cards with 1px hairline borders (--line) or solid --paper cards with hard 12–16px radius, not glassmorphism.

All imagery must be real project stills grouped by discipline (animation frames, VFX comps, CAD renders, UI screens, AR/VR captures, motion graphic loops, ad creatives) — shown in mixed aspect ratios inside a bento/masonry grid, never a single uniform stock-photo hero.

Cursor & motion personality

Custom cursor: 8px filled dot + 32px trailing ring (150ms ease lag). On hover over clickable elements, ring expands to 60px and inverts (ink↔paper).

Buttons: magnetic pull within 40px radius (translate up to 8px toward cursor), fill-transition background on hover (250ms ease-out).

Portfolio tiles: 2–4° tilt + 1.03 scale on hover, video/second-image crossfade over 400ms.

Grid

Asymmetric 12-col editorial grid. Break the "everything centered, everything 3-column" habit: overlap image/text blocks, offset column starts (e.g. text starts col 2, image spans col 6–12 and bleeds off the right edge), diagonal/angled section dividers instead of hard straight lines between sections.

3. Sitewide Interaction System

Element Behavior Navbar Sticky, shrinks/condenses on scroll (like Educore/Makro); pill-shaped primary CTA ("Explore Courses" / "Get in Touch"); mega-menu on "Services" hover showing all 10 disciplines with small icon + 1-line description each Cursor Custom cursor that grows/inverts color over clickable elements and portfolio thumbnails Scroll reveal Staggered fade+rise-in for text blocks and cards, triggered on viewport entry (not instant load) Pinned storytelling sections For "Why learn with us" / process sections: sticky visual on one side, copy scrolling past on the other (Makro-style scroll-pin) Marquee strips Horizontal auto-scrolling strip of brand/hiring-partner logos and a second one of student software tools (Blender, Figma, Rhino/Matrix for CAD, Unreal, After Effects, etc.) Hover-reveal cards Portfolio/course cards reveal a short video loop or secondary image + tag chips on hover instead of static thumbnails Accordions & tabs Curriculum breakdown per course uses accordion (collapsed by default, one open); FAQ uses categorized tabs Micro-interactions Buttons have magnetic pull + fill-transition on hover; numbers/stats count up when scrolled into view; section dividers use subtle diagonal/curve transitions instead of hard straight lines Page transitions Soft fade + slight vertical slide between page navigations (SPA-like feel even if multi-page)

Exact animation timings (use these, don't leave them vague)

Scroll-reveal: opacity 0→1, translateY 24px→0, duration 600ms, ease: cubic-bezier(0.16,1,0.3,1), staggered 80ms per child element.

Navbar condense: triggers after 80px scroll, height 88px→64px, duration 300ms ease.

Marquee: continuous linear scroll, 40s loop, pause on hover.

Count-up stats: trigger on 50% viewport entry, 1.2s ease-out count, no re-trigger on scroll-back.

Hover card tilt/scale: 250ms ease-out in, 400ms ease-in out (slower release feels premium).

Page transition: exit 300ms fade+slide, enter 400ms fade+slide, 120ms overlap/crossfade.

4. Site Architecture

A) Home — section-by-section build

1. Hero (100vh, --ink background, grain overlay on)

Eyebrow tag top-left: A CREATIVE ARTS ACADEMY

Headline (Fraunces, mixed weight, ~120px desktop / 48px mobile):

"Learn the craft. Ship the work." ("Ship the work." in italic, --accent-warm)

Below it, a single-line rotating word component cycling every 1.8s through the 10 disciplines, styled as a small pill/tag inline with a static phrase: "We teach → [Animation]" (word swaps with a vertical slide-up transition, 300ms).

Subtext (grotesk, 18px, --accent-bone): "Ten disciplines. One studio-style academy. Cohorts led by working professionals in animation, VFX, CAD, and design."

Dual CTA: primary pill button --accent-warm fill "Explore Courses →", secondary ghost button "Book a Free Call"

Right/bottom of hero: 3–5 floating project-still cards (mixed sizes, like Makro's layered dashboard cards) at different z-depths, subtle independent parallax on mouse-move (±15px max), each card a real project thumbnail with a tiny caption chip ("VFX · Comp breakdown").

2. Trust/tools marquee — two stacked marquees, opposite directions: row 1 = hiring-partner/placement logos, row 2 = software/tool icons taught (Blender, Figma, Rhino/Matrix, Unreal Engine, After Effects, Premiere, ZBrush, Unity).

3. "What We Teach" — 10-discipline bento grid

Section eyebrow: 02 / WHAT WE TEACH

Heading: "Ten crafts. One creative spine."

Asymmetric bento grid (not a uniform 5x2) — mix large (2x2) and small (1x1) tiles so 2–3 flagship disciplines (e.g. Animation, UI/UX, Jewellery CAD) get bigger tiles.

Each tile: dark card, discipline name, 1-line hook, on hover crossfades to a project clip/image and reveals "View courses →". Example hooks:

Animation — "Frame by frame, build a reel that gets you hired."

VFX — "Comp, track, and blow things up — believably."

UI/UX — "Design systems real products ship with."

Video Editing — "Cut stories, not just clips."

Jewellery CAD — "Sketch to render-ready CAD, the way studios work."

AR/VR — "Design experiences people step into."

Game Design & Dev — "From mechanic to playable build."

Graphic Design — "Typography, brand, print — done right."

Motion Graphics — "Make static things move with intent."

Digital Marketing — "Grow creative work into a business."

4. Why-us — scroll-pinned section

Left column pinned: a looping muted video/project reel in a rounded frame.

Right column scrolls through 4 value props, each swapping the pinned video as it enters view (Makro-style pin-and-swap): "Taught by working professionals" / "Real client-style briefs, not toy exercises" / "Portfolio-first curriculum" / "Placement + freelance pipeline support."

5. Featured work — horizontal-scroll gallery (drag or scroll-jacked), pulls 8–10 pieces across disciplines, each opens portfolio case study on click.

6. Stats band — full-width --paper section, 4 stat blocks with count-up: "500+ Students Placed", "10 Disciplines", "50+ Industry Mentors", "4.8/5 Average Rating".

7. Testimonials — draggable carousel, cards on --ink, each: student photo, name, course taken, outcome line ("Hired as Junior VFX Artist @ [Studio]"), 2-line quote.

8. Explore-courses CTA band — angled-edge section, big line "Pick your craft. Start this month." + button to Services.

9. FAQ preview — 3 tabbed questions (General / Fees / Placement), accordion style, "See all FAQs →" link to Services.

10. Closing CTA — mirrors hero typography treatment, full-bleed, "Your next portfolio piece starts here."

11. Footer — dark, sitemap columns (Courses, Company, Resources), newsletter input, social icons, small print + legal links.

B) Services (Courses)

Hero: eyebrow SERVICES / 02, headline "Ten paths. Pick your craft.", short intro line.

Filter bar (sticky under nav on scroll): pill tabs — All / Design / Motion & VFX / 3D & CAD / Dev & Immersive / Marketing.

Course grid: cards in --paper on --ink background, each shows discipline icon, course name, duration ("12 weeks"), format badge (Self-paced/Cohort), and on hover, background image crossfades to a 3-second muted preview clip.

Click → detail view (accordion expand in-place OR dedicated template page — recommend dedicated page for SEO):

Header: course name, one-line promise, hero image/video, "Enroll now" pill CTA (sticky on scroll for this page).

Curriculum accordion: modules by week, one open by default, others collapsed (Educore pattern).

Tools-taught strip (icon row).

Instructor snapshot card (photo, name, 1-line credibility stat, "12+ yrs at [Studio]" style).

Outcomes section: "What you'll build" — 3–6 project thumbnails.

Pricing: 3-tier cards — Self-Paced / Cohort (marked "Most Popular", visually elevated) / 1-on-1 Mentorship — each listing inclusions, price, CTA.

Bottom FAQ specific to that course.

"Compare programs" table (sticky-header table): rows = disciplines, columns = duration / format / starting price / next batch date.

Global FAQ block at page bottom, tabbed by category (General / Curriculum / Payments / Placement).

C) Portfolio (Student & Studio Work)

Hero: eyebrow PORTFOLIO / 03, headline "Work that speaks first."

Filter chips by discipline (same 10 tags) + "All".

Masonry/bento gallery, mixed tile sizes (never uniform grid) — tile hover: 2–4° tilt, crossfade to video loop, tag chip appears ("Motion Graphics · Student Project").

Click tile → case study template:

Full-bleed hero image/video of final work.

"The Brief" — 2–3 sentence problem statement.

"The Process" — 3–5 process images/stills with short captions (this is the long-form editorial scroll section — large imagery, generous whitespace, one idea per screen).

"The Result" — final polished piece, large format, plus student name + course taken (link to that course).

Next/prev case study navigation at bottom.

Closing band: "Built by our students. Yours could be next." → CTA to Services.

D) About

Hero: eyebrow ABOUT / 04, headline "We teach the way studios actually work."

Founder/studio story as a scroll-driven timeline — kinetic type milestones (year + one-line event) revealing as user scrolls, not a static paragraph wall.

Mentor/instructor grid: photo, name, specialty tag, one notable credit line — same card DNA as the Services instructor snapshot, repeated for the full team, filterable by discipline.

Values section: 4–5 pillars in a horizontal scroll or grid, icon + short line each (e.g. "Portfolio > Certificates", "Working pros, not full-time lecturers", "Small cohorts, real critique").

Studio/behind-the-scenes gallery — candid images of workspace, critique sessions, student work-in-progress.

Press/recognition marquee (if applicable).

Closing CTA → Services or Contact.

E) Contact

Hero: eyebrow CONTACT / 05, headline "Let's build your next reel."

Split layout:

Left: form — Name, Email, Phone, "Which discipline interests you?" (dropdown of the 10), Message, Budget/goal (optional dropdown), submit button (magnetic, fills on hover, shows inline success state — no page reload).

Right: studio details card — address, embedded map (styled to match dark theme, not default Google blue), response-time note ("We reply within 24 hours"), direct email/phone, social icons, WhatsApp quick-chat link.

Optional secondary CTA: "Prefer to talk it through? Book a free 15-min call" → calendar embed (Calendly-style) opening in a modal.

Mini FAQ (3–4 items): fees, batch timing, online vs in-studio, refund/trial policy.

No footer CTA repeat needed here — form is the CTA.

5. Content/Copy Tone

Confident, mentor-like, slightly informal — avoid corporate LMS language ("empower your learning journey"). Prefer direct, outcome-focused lines like Educore's "Ship 6 case studies, not toy exercises." Every discipline should have its own short, punchy positioning line, e.g.:

Animation — "Frame by frame, build a reel that gets you hired."

Jewellery CAD — "From sketch to render-ready CAD, the way studios actually work."

AR/VR — "Design experiences people step into, not just look at."

6. Technical Notes (for the builder/developer)

Recommend building in Framer (given the reference sites) for fastest path to this interaction quality, or Next.js + Tailwind + GSAP/Framer Motion if custom code is preferred for more control.

CMS-driven collections for: Courses, Instructors, Portfolio/Case Studies, Testimonials, FAQ — so content can be added without redesigning.

Fully responsive; simplify parallax/pinned effects gracefully on mobile (swap for standard stacked scroll reveal).

Performance: lazy-load hover-preview videos, compress imagery, keep custom cursor and marquees disabled/simplified on touch devices.

7. Reusable Component Spec (build these once, use everywhere)

Component Key details Pill button (primary) --accent-warm fill, --ink text, 9999px radius, 16px/28px padding, magnetic hover, fill-slide effect Pill button (ghost) 1px --line border, transparent, --paper text, fills solid on hover Discipline card --paper/--ink card, icon top, 1-line hook, hover image→video crossfade, tag chip bottom-left Eyebrow label uppercase, 12–13px, 0.12em tracking, --accent-cool or --accent-bone, format "0X / SECTION NAME" Stat block large count-up number (Fraunces, 56px), small label below, triggers once on scroll-in Testimonial card photo (64px circle), name/role, outcome line in --accent-warm, 2-line quote, card on --ink Accordion row title + chevron (rotates 180° open), 1 open by default, 300ms height transition Pricing card 3-up, middle card elevated (scale 1.04, --accent-warm border), feature checklist, CTA pinned to bottom Marquee strip flex row, duplicated content for seamless loop, linear 40s, pause-on-hover Filter chip pill, inactive = --line border, active = --accent-warm fill Nav sticky, condenses on scroll, mega-menu dropdown for Services listing all 10 disciplines with icon + 1-liner

8. Deliverables Checklist

[ ] Design system (color, type scale, spacing, button/card components)

[ ] Home, Services, Portfolio, About, Contact — full hi-fi designs (desktop + mobile)

[ ] Course detail template (reusable for all 10 disciplines)

[ ] Case study template

[ ] Component library (cards, accordions, tabs, marquee, testimonial carousel, pricing table)

[ ] Motion/interaction spec (hover states, scroll triggers, transitions)

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
