const fs = require('fs');
let code = fs.readFileSync('src/components/site/nav.tsx', 'utf8');

code = code.replace(
  '{STUDIO.name.split(" & ")[0]}\n          <span className="text-paper/50"> &amp; </span>\n          {STUDIO.name.split(" & ")[1]}',
  '<img src="/logo.png" alt={STUDIO.name} className="h-6 w-auto object-contain" />\n          <span>{STUDIO.name}</span>'
);

code = code.replace(
  '<Link to="/" className="display text-xl tracking-tight text-paper">',
  '<Link to="/" className="flex items-center gap-2 display text-xl tracking-tight text-paper">'
);

code = code.replace(
  '<Link to="/" className="display text-xl tracking-tight text-paper">\n          {STUDIO.name}\n        </Link>',
  '<Link to="/" className="flex items-center gap-2 display text-xl tracking-tight text-paper">\n          <img src="/logo.png" alt={STUDIO.name} className="h-6 w-auto object-contain" />\n          <span>{STUDIO.name}</span>\n        </Link>'
);

fs.writeFileSync('src/components/site/nav.tsx', code);
