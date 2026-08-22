const fs = require('fs');

let navCode = fs.readFileSync('src/components/site/nav.tsx', 'utf8');
navCode = navCode.replace(
  '<img src="/logo.png" alt={STUDIO.name} className="h-6 w-auto object-contain" />\n          <span>{STUDIO.name}</span>',
  '<img src="/logo.png" alt={STUDIO.name} className="h-6 w-auto object-contain" />'
);
navCode = navCode.replace(
  '<img src="/logo.png" alt={STUDIO.name} className="h-6 w-auto object-contain" />\n          <span>{STUDIO.name}</span>',
  '<img src="/logo.png" alt={STUDIO.name} className="h-6 w-auto object-contain" />'
);
fs.writeFileSync('src/components/site/nav.tsx', navCode);

let footerCode = fs.readFileSync('src/components/site/footer.tsx', 'utf8');
footerCode = footerCode.replace(
  '<div className="flex items-center gap-3">\n              <img src="/logo.png" alt={STUDIO.name} className="h-10 w-auto object-contain" />\n              <p className="display text-3xl text-paper">{STUDIO.name}</p>\n            </div>',
  '<div className="flex items-center gap-3">\n              <img src="/logo.png" alt={STUDIO.name} className="h-10 w-auto object-contain" />\n            </div>'
);
fs.writeFileSync('src/components/site/footer.tsx', footerCode);
