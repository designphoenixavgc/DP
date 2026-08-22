const fs = require('fs');
let code = fs.readFileSync('src/components/site/footer.tsx', 'utf8');

code = code.replace(
  '<p className="display text-3xl text-paper">\n              {STUDIO.name.split(" & ")[0]}\n              <span className="text-warm"> &amp; </span>\n              {STUDIO.name.split(" & ")[1]}\n            </p>',
  '<div className="flex items-center gap-3">\n              <img src="/logo.png" alt={STUDIO.name} className="h-10 w-auto object-contain" />\n              <p className="display text-3xl text-paper">{STUDIO.name}</p>\n            </div>'
);

fs.writeFileSync('src/components/site/footer.tsx', code);
