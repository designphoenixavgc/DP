const fs = require('fs');

const code = fs.readFileSync('extracted_text.txt', 'utf8');
// It might be easier to use puppeteer to execute the app and extract the text from the DOM.
