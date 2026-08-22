const puppeteer = require('puppeteer');

(async () => {
  try {
    const browser = await puppeteer.launch({ args: ['--no-sandbox', '--disable-setuid-sandbox'] });
    const page = await browser.newPage();
    await page.goto('https://designphoenixavgc.netlify.app/', { waitUntil: 'networkidle0' });
    const text = await page.evaluate(() => document.body.innerText);
    const fs = require('fs');
    fs.writeFileSync('page_text.txt', text);
    await browser.close();
    console.log("Done");
  } catch (e) {
    console.error(e);
  }
})();
