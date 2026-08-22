const fs = require('fs');

let code = fs.readFileSync('src/routes/index.tsx', 'utf8');

// Add FloatingOrbs
code = code.replace(
  'import { CountUp } from "@/components/site/primitives";',
  'import { CountUp } from "@/components/site/primitives";\n\nfunction FloatingOrbs() {\n  return (\n    <div className="pointer-events-none absolute inset-0 overflow-hidden z-[0]">\n      <motion.div animate={{ y: [0, -30, 0], x: [0, 20, 0] }} transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }} className="absolute -top-40 -left-20 size-[600px] rounded-full bg-[#00A3FF]/15 blur-[120px]" />\n      <motion.div animate={{ y: [0, 50, 0], x: [0, -40, 0] }} transition={{ duration: 15, repeat: Infinity, ease: "easeInOut", delay: 2 }} className="absolute top-1/3 -right-40 size-[700px] rounded-full bg-[#00D4FF]/15 blur-[150px]" />\n    </div>\n  );\n}'
);

// Add to hero section
code = code.replace(
  '<main className="relative min-h-screen">',
  '<main className="relative min-h-screen">\n      <FloatingOrbs />'
);

// Make CountUp card glassy
code = code.replace(
  'bg-ink/80 backdrop-blur-xl p-8 shadow-2xl w-64"',
  'bg-white/40 backdrop-blur-2xl border-white/60 p-8 shadow-[0_8px_32px_rgba(0,163,255,0.05)] w-64"'
);

// Make Bento grid glass
code = code.replace(
  'rounded-[24px] bg-ink-2 border border-line p-8',
  'rounded-[24px] bg-white/40 backdrop-blur-xl border border-white/50 p-8 shadow-xl shadow-black/[0.02]'
);

// Animate bento grid hover
code = code.replace(
  '<Reveal\n              as="div"',
  '<Reveal\n              as={motion.div}\n              whileHover={{ y: -8, scale: 1.01 }}\n              transition={{ duration: 0.4, ease: "easeOut" }}'
);
code = code.replace(
  '<Reveal as="div" key={cs.slug}',
  '<Reveal as={motion.div} key={cs.slug} whileHover={{ y: -8, scale: 1.01 }} transition={{ duration: 0.4, ease: "easeOut" }}'
);

fs.writeFileSync('src/routes/index.tsx', code);
