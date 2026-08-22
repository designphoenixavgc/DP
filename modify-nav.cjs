const fs = require('fs');

let code = fs.readFileSync('src/components/site/nav.tsx', 'utf8');

code = code.replace(
  'bg-ink/70 px-8 py-4 backdrop-blur-md',
  'bg-white/40 px-8 py-4 backdrop-blur-2xl border-white/60 shadow-[0_4px_24px_rgba(0,0,0,0.02)]'
);

code = code.replace(
  'bg-ink/80 px-5 backdrop-blur-md',
  'bg-white/40 px-5 backdrop-blur-2xl border-white/60 shadow-[0_4px_24px_rgba(0,0,0,0.02)]'
);

fs.writeFileSync('src/components/site/nav.tsx', code);
