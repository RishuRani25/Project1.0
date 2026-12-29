const { chromium } = require("playwright");

async function run() {
  let browser;

  try {
    browser = await chromium.launch({ headless: false }); // visible window
    const page = await browser.newPage();

    await page.goto("https://example.com", { waitUntil: "load", timeout: 30000 });

    console.log("Page title:", await page.title());

    await page.waitForTimeout(3000); // only so you can see the window
  } catch (err) {
    console.log("Something went wrong:", err.message);
  } finally {
    if (browser) await browser.close(); // runs on success or failure
  }
}

run();
