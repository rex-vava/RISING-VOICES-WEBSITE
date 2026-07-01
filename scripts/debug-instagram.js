const { chromium } = require("playwright-core");

async function main() {
  const browser = await chromium.launch({ channel: "msedge", headless: true });
  const page = await browser.newPage();
  await page.goto("https://www.instagram.com/risingvoices_rwanda/", {
    waitUntil: "networkidle",
    timeout: 90000
  });
  await page.waitForTimeout(5000);
  const title = await page.title();
  const text = await page.evaluate(() => document.body.innerText.slice(0, 2000));
  const links = await page.evaluate(() =>
    Array.from(document.querySelectorAll("a"))
      .map((a) => a.href)
      .filter((href) => href.includes("/p/") || href.includes("/reel/"))
      .slice(0, 20)
  );
  const imgs = await page.evaluate(() =>
    Array.from(document.querySelectorAll("img"))
      .map((img) => img.src)
      .filter((src) => src.includes("cdninstagram"))
      .slice(0, 20)
  );
  console.log("title:", title);
  console.log("text:", text);
  console.log("links:", links.length, links);
  console.log("imgs:", imgs.length, imgs);
  await page.screenshot({ path: "instagram-debug.png", fullPage: true });
  await browser.close();
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
