import workAnimation from "@/assets/work-animation.jpg";
import workVfx from "@/assets/work-vfx.jpg";
import workCad from "@/assets/work-cad.jpg";
import workUiux from "@/assets/work-uiux.jpg";
import workMotion from "@/assets/work-motion.jpg";
import workArvr from "@/assets/work-arvr.jpg";
import studioCritique from "@/assets/studio-critique.jpg";

export const STUDIO = {
  name: "DesignPhoenix",
  tagline: "Leading Creative Education Institute",
  email: "designphoenixavgc@gmail.com",
  phone: "+91 9344945250",
  whatsapp: "https://wa.me/919344945250",
  address: "Hosur, Tamil Nadu",
};

export const images = {
  workAnimation,
  workVfx,
  workCad,
  workUiux,
  workMotion,
  workArvr,
  studioCritique,
};

export type Track = "Design" | "Motion & VFX" | "3D & CAD" | "Dev & Immersive" | "Marketing";

export type Course = {
  slug: string;
  name: string;
  hook: string;
  promise: string;
  track: Track;
  duration: string;
  format: "Cohort" | "Self-paced";
  price: string;
  nextBatch: string;
  image: string;
  size: "lg" | "md" | "sm";
  tools: string[];
  modules: { week: string; title: string; body: string }[];
  builds: string[];
  instructor: { name: string; credit: string; stat: string };
};

const mod = (week: string, title: string, body: string) => ({ week, title, body });

export const courses: Course[] = [
  {
    slug: "animation",
    name: "3D Animation & VFX Pro",
    hook: "Frame by frame, build a reel that gets you hired.",
    promise: "Twelve weeks of bodies in motion — from bouncing balls to a shot-ready acting beat.",
    track: "Motion & VFX",
    duration: "16 weeks",
    format: "Cohort",
    price: "₹1,10,000",
    nextBatch: "12 Sept",
    image: workAnimation,
    size: "lg",
    tools: ["Blender", "Maya", "ToonBoom", "Krita"],
    modules: [
      mod(
        "Week 01–02",
        "Principles, honestly applied",
        "Timing, spacing, arcs. You animate them, we tear them apart in critique.",
      ),
      mod(
        "Week 03–05",
        "Body mechanics",
        "Walks, jumps, weight shifts. Reference shooting and blocking passes.",
      ),
      mod(
        "Week 06–09",
        "Acting for animation",
        "Dialogue beats, subtext, facial performance on a rigged character.",
      ),
      mod(
        "Week 10–13",
        "Shot production",
        "Two portfolio shots taken from blocking to polish under studio-style dailies.",
      ),
      mod(
        "Week 14–16",
        "Reel cut",
        "Edit, grade, title and ship a 60-second reel plus a breakdown.",
      ),
    ],
    builds: ["A 60s animation reel", "Two polished acting shots", "A body-mechanics sequence"],
    instructor: {
      name: "Ira Menon",
      credit: "Animation Lead",
      stat: "12+ yrs — feature animation, Mumbai & Vancouver",
    },
  },
  {
    slug: "vfx",
    name: "VFX Compositing Masterclass",
    hook: "Comp, track, and blow things up — believably.",
    promise:
      "Learn the invisible craft: plates, tracks, mattes and comps that hold up on a 4K screen.",
    track: "Motion & VFX",
    duration: "14 weeks",
    format: "Cohort",
    price: "₹98,000",
    nextBatch: "5 Sept",
    image: workVfx,
    size: "md",
    tools: ["Nuke", "Houdini", "After Effects", "Mocha"],
    modules: [
      mod(
        "Week 01–03",
        "Comp fundamentals",
        "Merge maths, colour space, keying that doesn't fringe.",
      ),
      mod(
        "Week 04–06",
        "Tracking & integration",
        "2D/3D tracks, camera solves, matchmoved set extensions.",
      ),
      mod(
        "Week 07–10",
        "FX simulation",
        "Smoke, destruction and debris that respect real physics.",
      ),
      mod("Week 11–14", "Shot finishing", "Grade, grain match and a full breakdown video."),
    ],
    builds: ["A set-extension shot", "A destruction FX shot", "A breakdown reel"],
    instructor: {
      name: "Devraj Nair",
      credit: "Compositing Supervisor",
      stat: "9 yrs — episodic VFX, 40+ delivered shots",
    },
  },
  {
    slug: "ui-ux",
    name: "UI/UX Design Professional",
    hook: "Design systems real products ship with.",
    promise: "Research to handoff, with the messy middle included — not a dribbble beauty contest.",
    track: "Design",
    duration: "12 weeks",
    format: "Cohort",
    price: "₹86,000",
    nextBatch: "29 Aug",
    image: workUiux,
    size: "lg",
    tools: ["Figma", "Framer", "Maze", "Notion"],
    modules: [
      mod(
        "Week 01–02",
        "Problem framing",
        "Interviews, jobs-to-be-done, and writing a brief worth designing against.",
      ),
      mod(
        "Week 03–05",
        "Flows & structure",
        "IA, wireflows, and the boring screens that decide whether a product works.",
      ),
      mod(
        "Week 06–09",
        "Systems & craft",
        "Tokens, components, states, motion specs, accessibility.",
      ),
      mod(
        "Week 10–12",
        "Case study writing",
        "Ship three case studies that survive a hiring manager's scroll.",
      ),
    ],
    builds: ["Three product case studies", "A working design system", "A tested prototype"],
    instructor: {
      name: "Saira Kapoor",
      credit: "Product Design Lead",
      stat: "10 yrs — fintech & consumer apps at scale",
    },
  },
  {
    slug: "video-editing",
    name: "Video Editing",
    hook: "Cut stories, not just clips.",
    promise: "Rhythm, structure and sound — the three things that separate an edit from footage.",
    track: "Motion & VFX",
    duration: "10 weeks",
    format: "Self-paced",
    price: "₹54,000",
    nextBatch: "Rolling",
    image: workVfx,
    size: "sm",
    tools: ["Premiere Pro", "DaVinci Resolve", "Audition"],
    modules: [
      mod(
        "Week 01–02",
        "Assembly & selects",
        "Reading rushes fast and finding the spine of a story.",
      ),
      mod("Week 03–05", "Rhythm & sound", "Cut points, J/L cuts, sound design as structure."),
      mod("Week 06–08", "Grade & finish", "Node-based grading, LUTs, delivery specs."),
      mod("Week 09–10", "Three formats", "A brand film, a doc scene and a 15s vertical cut."),
    ],
    builds: ["A 90s brand film", "A documentary scene", "A vertical ad cut"],
    instructor: {
      name: "Meher D'Souza",
      credit: "Editor",
      stat: "8 yrs — commercials & long-form docs",
    },
  },
  {
    slug: "game-dev",
    name: "Game Development Masterclass",
    hook: "From sketch to render-ready CAD, the way studios actually work.",
    promise:
      "Manufacturable files, not pretty geometry. Built with a working bench jeweller in the room.",
    track: "3D & CAD",
    duration: "14 weeks",
    format: "Cohort",
    price: "₹92,000",
    nextBatch: "19 Sept",
    image: workCad,
    size: "lg",
    tools: ["Rhino", "Matrix", "ZBrush", "KeyShot"],
    modules: [
      mod(
        "Week 01–03",
        "Rhino foundations",
        "Curves, surfaces and tolerances that survive casting.",
      ),
      mod("Week 04–07", "Matrix workflows", "Prong sets, pavé, gallery work and stone libraries."),
      mod("Week 08–11", "Organic form", "ZBrush sculpting for hand-carved character in metal."),
      mod(
        "Week 12–14",
        "Render & spec sheet",
        "KeyShot lighting, weight estimates, client-ready spec sheets.",
      ),
    ],
    builds: ["A bridal set", "A pavé statement piece", "A production spec sheet"],
    instructor: {
      name: "Nikhil Shah",
      credit: "CAD Studio Owner",
      stat: "15 yrs — 4,000+ pieces to production",
    },
  },
  {
    slug: "ar-vr",
    name: "AR/VR",
    hook: "Design experiences people step into, not just look at.",
    promise: "Spatial interaction, comfort, and shipping a headset build people can actually try.",
    track: "Dev & Immersive",
    duration: "14 weeks",
    format: "Cohort",
    price: "₹1,05,000",
    nextBatch: "3 Oct",
    image: workArvr,
    size: "md",
    tools: ["Unity", "Unreal Engine", "Blender", "Quest SDK"],
    modules: [
      mod(
        "Week 01–03",
        "Spatial thinking",
        "Scale, comfort, locomotion and why bad VR makes people sick.",
      ),
      mod("Week 04–07", "Interaction build", "Hands, grabs, gaze and haptics in Unity."),
      mod("Week 08–11", "Environment craft", "Optimised assets, baked lighting, 90fps budgets."),
      mod("Week 12–14", "Ship a build", "Package, test with users, publish a sideloadable demo."),
    ],
    builds: ["A playable VR demo", "An AR try-on prototype", "A spatial UI kit"],
    instructor: {
      name: "Aarav Bose",
      credit: "Immersive Director",
      stat: "7 yrs — museum & retail XR installs",
    },
  },
  {
    slug: "game-design",
    name: "Game Design & Dev",
    hook: "From mechanic to playable build.",
    promise: "Design a loop, prototype it in a week, and iterate until it's actually fun.",
    track: "Dev & Immersive",
    duration: "16 weeks",
    format: "Cohort",
    price: "₹1,08,000",
    nextBatch: "3 Oct",
    image: workMotion,
    size: "md",
    tools: ["Unity", "Unreal Engine", "Blender", "Aseprite"],
    modules: [
      mod(
        "Week 01–04",
        "Loops & systems",
        "Core loop, economy, difficulty curves. Paper prototypes first.",
      ),
      mod("Week 05–09", "Build it", "C# scripting, state machines, input, juice and feedback."),
      mod("Week 10–13", "Level & art", "Blockout, pacing, asset pipeline and performance."),
      mod("Week 14–16", "Playtest & ship", "Playtest rounds, a trailer and an itch.io release."),
    ],
    builds: ["A shipped playable game", "A design doc", "A 45s trailer"],
    instructor: {
      name: "Kabir Rana",
      credit: "Gameplay Engineer",
      stat: "11 yrs — 3 shipped titles",
    },
  },
  {
    slug: "graphic-design",
    name: "Digital Comics & Illustration",
    hook: "Typography, brand, print — done right.",
    promise: "Type-led, print-literate design. Identity work that holds up off-screen.",
    track: "Design",
    duration: "10 weeks",
    format: "Self-paced",
    price: "₹48,000",
    nextBatch: "Rolling",
    image: workMotion,
    size: "sm",
    tools: ["Illustrator", "InDesign", "Photoshop", "Glyphs"],
    modules: [
      mod("Week 01–03", "Type first", "Anatomy, pairing, grids and the discipline of hierarchy."),
      mod("Week 04–06", "Identity", "Marks, systems, and writing a brand's visual rules."),
      mod("Week 07–08", "Print craft", "Pre-press, stock, finishes and a press check."),
      mod("Week 09–10", "Portfolio set", "A brand book and a printed editorial piece."),
    ],
    builds: ["A full brand identity", "A printed editorial spread", "A poster series"],
    instructor: {
      name: "Tara Iyer",
      credit: "Brand Designer",
      stat: "13 yrs — identity work for 60+ studios",
    },
  },
  {
    slug: "motion-graphics",
    name: "Motion Graphics Online",
    hook: "Make static things move with intent.",
    promise: "Design in motion: kinetic type, brand systems that animate, and clean delivery.",
    track: "Motion & VFX",
    duration: "12 weeks",
    format: "Cohort",
    price: "₹72,000",
    nextBatch: "12 Sept",
    image: workMotion,
    size: "md",
    tools: ["After Effects", "Cinema 4D", "Figma", "Lottie"],
    modules: [
      mod(
        "Week 01–03",
        "Curves & timing",
        "Graph editor fluency. Easing that feels designed, not default.",
      ),
      mod("Week 04–06", "Kinetic type", "Typographic systems in motion, on brand."),
      mod("Week 07–09", "3D integration", "C4D scenes, lighting, render passes into comp."),
      mod(
        "Week 10–12",
        "Brand package",
        "A full motion identity: logo, lower thirds, transitions.",
      ),
    ],
    builds: ["A motion brand package", "A kinetic type film", "A 3D product loop"],
    instructor: {
      name: "Ravi Chandran",
      credit: "Motion Director",
      stat: "9 yrs — broadcast & brand systems",
    },
  },
  {
    slug: "digital-marketing",
    name: "Digital Marketing",
    hook: "Grow creative work into a business.",
    promise:
      "For makers who want clients — positioning, creative testing and channels that pay back.",
    track: "Marketing",
    duration: "8 weeks",
    format: "Self-paced",
    price: "₹38,000",
    nextBatch: "Rolling",
    image: workUiux,
    size: "sm",
    tools: ["Meta Ads", "Google Ads", "GA4", "Figma"],
    modules: [
      mod("Week 01–02", "Positioning", "Who you're for, what you charge, and why they pick you."),
      mod(
        "Week 03–05",
        "Creative that converts",
        "Hooks, formats, testing frameworks for creative work.",
      ),
      mod(
        "Week 06–08",
        "Channels & numbers",
        "Paid, organic, email, and reading a dashboard honestly.",
      ),
    ],
    builds: ["A live campaign", "A creative testing matrix", "A studio pitch deck"],
    instructor: {
      name: "Zoya Ahmed",
      credit: "Growth Consultant",
      stat: "10 yrs — creator & studio growth",
    },
  },
];

export const tracks: ("All" | Track)[] = [
  "All",
  "Design",
  "Motion & VFX",
  "3D & CAD",
  "Dev & Immersive",
  "Marketing",
];

export const tools = [
  "Blender",
  "Figma",
  "Rhino",
  "Matrix",
  "Unreal Engine",
  "After Effects",
  "Premiere Pro",
  "ZBrush",
  "Unity",
  "Nuke",
  "Houdini",
  "DaVinci Resolve",
];

export const partners = [
  "Prana Studios",
  "Redchillies VFX",
  "Zynga",
  "Ubisoft",
  "Tanishq",
  "Swiggy Design",
  "Dneg",
  "Phantom FX",
  "CRED",
  "Nykaa",
];

export type CaseStudy = {
  slug: string;
  title: string;
  discipline: string;
  courseSlug: string;
  student: string;
  image: string;
  span: "tall" | "wide" | "square";
  brief: string;
  process: { caption: string; image: string }[];
  result: string;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "weight-of-water",
    title: "The Weight of Water",
    discipline: "Animation",
    courseSlug: "animation",
    student: "Ananya Rao",
    image: workAnimation,
    span: "tall",
    brief:
      "A 45-second acting beat about hesitation, carried entirely by a character lifting something heavier than they expected.",
    process: [
      {
        caption: "Reference shoot in the studio — three takes, one usable.",
        image: studioCritique,
      },
      {
        caption: "Blocking pass with stepped keys, held for six days of critique.",
        image: workAnimation,
      },
      { caption: "Spline and polish; the shoulder arc was rebuilt twice.", image: workMotion },
    ],
    result:
      "The shot opened Ananya's reel and got her a junior animation seat within five weeks of graduating.",
  },
  {
    slug: "monsoon-collapse",
    title: "Monsoon Collapse",
    discipline: "VFX",
    courseSlug: "vfx",
    student: "Farhan Qureshi",
    image: workVfx,
    span: "wide",
    brief:
      "Take a flat rooftop plate shot on a phone and destroy it convincingly — full CG debris, smoke and a matched grade.",
    process: [
      { caption: "Camera solve and cleanup of the handheld plate.", image: workVfx },
      {
        caption: "Houdini RBD pass; four sim iterations before the timing read.",
        image: workMotion,
      },
      { caption: "Comp: light wrap, grain match, atmospheric depth.", image: workVfx },
    ],
    result: "A 12-second shot that reads as plate photography until the breakdown starts.",
  },
  {
    slug: "kalyani-bridal",
    title: "Kalyani Bridal Set",
    discipline: "Jewellery CAD",
    courseSlug: "jewellery-cad",
    student: "Preeti Menon",
    image: workCad,
    span: "square",
    brief:
      "A five-piece bridal set for a real Jaipur client, designed to cast in 18k with a strict metal-weight ceiling.",
    process: [
      {
        caption: "Hand sketches reviewed against the client's heritage references.",
        image: workCad,
      },
      { caption: "Rhino surfacing, then pavé layout in Matrix.", image: workCad },
      { caption: "KeyShot renders and a manufacturing spec sheet.", image: workCad },
    ],
    result: "Cast and delivered. The set came in 0.4g under the weight target.",
  },
  {
    slug: "ledger-app",
    title: "Ledger — Field Payments",
    discipline: "UI/UX Design",
    courseSlug: "ui-ux",
    student: "Vikram Sethi",
    image: workUiux,
    span: "wide",
    brief:
      "Redesign a payments tool used by field agents on cheap Android phones with unreliable connectivity.",
    process: [
      { caption: "Nine agent interviews, transcribed and tagged.", image: studioCritique },
      { caption: "Offline-first flow mapping and error-state inventory.", image: workUiux },
      { caption: "Component library with states, tokens and motion specs.", image: workUiux },
    ],
    result: "Task completion in unmoderated testing rose from 61% to 92% across five core flows.",
  },
  {
    slug: "spatial-atelier",
    title: "Spatial Atelier",
    discipline: "AR/VR",
    courseSlug: "ar-vr",
    student: "Rhea Kulkarni",
    image: workArvr,
    span: "tall",
    brief:
      "A VR showroom where a customer can pick up, resize and try on jewellery pieces with hand tracking.",
    process: [
      { caption: "Comfort study — three locomotion options tested on 12 users.", image: workArvr },
      { caption: "Hand-grab interaction tuning in Unity.", image: workArvr },
      { caption: "Lighting bake to hold 90fps on standalone hardware.", image: workCad },
    ],
    result: "A sideloadable Quest build now used as a live sales demo by a Mumbai retailer.",
  },
  {
    slug: "orbit-identity",
    title: "Orbit — Motion Identity",
    discipline: "Motion Graphics",
    courseSlug: "motion-graphics",
    student: "Dhruv Pillai",
    image: workMotion,
    span: "square",
    brief:
      "Build a full motion identity for a fictional independent film festival — logo, stings, lower thirds, transitions.",
    process: [
      { caption: "Static system first: type scale, grid, colour.", image: workMotion },
      {
        caption: "Curve work in the graph editor; nothing left on default easing.",
        image: workMotion,
      },
      { caption: "C4D render passes composited back into the 2D system.", image: workMotion },
    ],
    result:
      "A 12-asset package with a written motion spec — the deliverable a real festival would buy.",
  },
  {
    slug: "night-shift",
    title: "Night Shift",
    discipline: "Game Design & Dev",
    courseSlug: "game-design",
    student: "Sana Fernandes",
    image: workMotion,
    span: "wide",
    brief:
      "A one-room stealth game about a janitor avoiding a security camera. One mechanic, taken all the way.",
    process: [
      {
        caption: "Paper prototype, twenty playtests before a line of code.",
        image: studioCritique,
      },
      { caption: "Unity blockout with tuned detection cones.", image: workUiux },
      { caption: "Art pass and juice — screen shake, audio cues, fail states.", image: workMotion },
    ],
    result: "Released on itch.io; 2,300 plays and a 4.6 rating in the first month.",
  },
  {
    slug: "salt-and-paper",
    title: "Salt & Paper",
    discipline: "Graphic Design",
    courseSlug: "graphic-design",
    student: "Imran Sheikh",
    image: workCad,
    span: "square",
    brief:
      "Identity and packaging for a small-batch sea salt producer, designed for offset print on uncoated stock.",
    process: [
      { caption: "Type exploration — twenty-two routes narrowed to three.", image: workMotion },
      { caption: "Dieline and mock-up tests on the actual stock.", image: workCad },
      { caption: "Press check at a Mumbai offset house.", image: studioCritique },
    ],
    result: "In production across nine SKUs, printed exactly as specified.",
  },
];

export const testimonials = [
  {
    name: "Aarav Sharma",
    course: "UI/UX Design",
    outcome: "Product Designer @ TechCorp",
    quote: "DesignPhoenix completely transformed my career. Their practical approach with real industry projects gave me the confidence and skills I needed to land my dream job.",
  },
  {
    name: "Priya Patel",
    course: "Animation & VFX",
    outcome: "3D Animator @ Studio X",
    quote: "The motion graphics course was life-changing. I now work with 50+ international clients and have built a successful freelance business.",
  },
  {
    name: "Rahul Verma",
    course: "Game Development",
    outcome: "Game Developer @ PlayQuest",
    quote: "I shipped something. That single fact changed every conversation I had with studios.",
  }
];

export const stats = [
  { value: 5000, suffix: "+", label: "Students Trained" },
  { value: 98, suffix: "%", label: "Placement Rate" },
  { value: 150, suffix: "+", label: "Partner Companies" },
  { value: 15, suffix: "L+", label: "Avg Package (₹)" },
  { value: 500, suffix: "+", label: "Live Projects" }
];

export const faqs: { category: string; items: { q: string; a: string }[] }[] = [
  {
    category: "General",
    items: [
      {
        q: "Do I need prior experience?",
        a: "For most disciplines, no. You need time and a willingness to be critiqued. AR/VR and Game Dev assume basic comfort with a computer and some logic; we'll tell you honestly on the call if a track is a stretch.",
      },
      {
        q: "Online or in-studio?",
        a: "Cohorts run hybrid: live critique sessions are in our Lower Parel studio, and every session is also streamed and recorded. Self-paced tracks are fully online with fortnightly live reviews.",
      },
      {
        q: "How big are the cohorts?",
        a: "Capped at 14. Below that number critique works; above it, it becomes a lecture.",
      },
    ],
  },
  {
    category: "Fees",
    items: [
      {
        q: "Are there payment plans?",
        a: "Yes — three or six month EMI on all cohort programs, no interest for the three-month plan.",
      },
      {
        q: "Is there a trial?",
        a: "The first week of any cohort is refundable in full, no questions. After that we run pro-rata refunds until week three.",
      },
      {
        q: "Do you offer scholarships?",
        a: "Six merit seats per quarter at 50% off, judged on a portfolio submission — not on grades.",
      },
    ],
  },
  {
    category: "Curriculum",
    items: [
      {
        q: "What software do I need?",
        a: "Everything we teach runs on licences we provide for the course duration, or on free tools like Blender and DaVinci Resolve.",
      },
      {
        q: "How much time per week?",
        a: "Cohorts assume 14–18 hours a week including critique. Self-paced tracks work at roughly 8 hours.",
      },
    ],
  },
  {
    category: "Placement",
    items: [
      {
        q: "Do you guarantee a job?",
        a: "No, and be suspicious of anyone who does. We guarantee portfolio reviews, studio introductions and freelance brief routing for 12 months after you finish.",
      },
      {
        q: "Who hires from here?",
        a: "Animation and VFX houses, product teams, jewellery ateliers and game studios across Mumbai, Bengaluru and Pune — plus a steady freelance pipeline.",
      },
    ],
  },
];

export const values = [
  { title: "Live Projects with Real Companies", body: "Work on cutting-edge skills with hands-on training and live projects from industry partners." },
  { title: "Industry Expert Mentors", body: "Learn directly from working professionals shaping the future of digital entertainment." },
  { title: "Guaranteed Job Placement", body: "Get personalized career guidance, interview preparation, and direct connections with hiring partners." },
  { title: "AI-Powered Services", body: "Next-generation learning with intelligent systems and adaptive curriculum powered by machine intelligence." },
  { title: "Internationally Recognized", body: "ISO 9001:2015 Certified and NSDC Approved Courses." }
];

export const timeline = [
  {
    year: "2014",
    event: "Two animators start teaching weekend classes out of a rented edit suite.",
  },
  {
    year: "2017",
    event: "First full cohort graduates; eleven of fourteen are hired within a quarter.",
  },
  { year: "2019", event: "Jewellery CAD launches with a working bench jeweller as co-instructor." },
  { year: "2021", event: "The studio floor moves to Kamala Mills. Critique room built first." },
  { year: "2023", event: "AR/VR and Game Dev added, both taught on live client briefs." },
  { year: "2026", event: "Ten disciplines, fifty mentors, five hundred students placed." },
];
