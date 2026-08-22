const fs = require('fs');
let code = fs.readFileSync('src/components/site/footer.tsx', 'utf8');

code = code.replace(
  'border-t border-line bg-ink',
  'border-t border-white/40 bg-white/30 backdrop-blur-3xl shadow-[0_-8px_32px_rgba(0,0,0,0.02)]'
);

fs.writeFileSync('src/components/site/footer.tsx', code);
