const fs = require('fs');
let code = fs.readFileSync('src/styles.css', 'utf8');

// Change ink to have a slight blue tint (very light, high-end creative agency feel)
code = code.replace('--ink: #ffffff;', '--ink: #fafcfd;');
code = code.replace('--ink-2: #f4f4f5;', '--ink-2: #f0f6fa;');
// Change bone slightly to fit the blue theme
code = code.replace('--accent-bone: #09090b;', '--accent-bone: #1e293b;');

fs.writeFileSync('src/styles.css', code);
