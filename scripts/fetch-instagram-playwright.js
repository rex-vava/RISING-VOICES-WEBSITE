const fs = require("fs");
const path = require("path");
const { chromium } = require("playwright-core");

const PROFILE_URL = "https://www.instagram.com/risingvoices_rwanda/";
const OUTPUT_PATH = path.join(__dirname, "..", "content", "instagram-fetched.json");

async function launchBrowser() {
  const channels = ["msedge", "chrome"];
  for (const channel of channels) {
    try {
      return await chromium.launch({ channel, headless: true });
    } catch (error) {
      console.warn(`Could not launch ${channel}:`, error.message);
    }
  }
  throw new Error("No supported browser channel found (msedge/chrome).");
}

async function extractPosts(page) {
  return page.evaluate(() => {
    const anchors = Array.from(document.querySelectorAll('a[href*="/p/"], a[href*="/reel/"]'));
    const posts = [];
    const seen = new Set();

    anchors.forEach((anchor) => {
      const href = anchor.getAttribute("href") || "";
      const match = href.match(/\/(p|reel)\/([^/?#]+)/);
      if (!match) {
        return;
      }
      const shortcode = match[2];
      if (seen.has(shortcode)) {
        return;
      }
      seen.add(shortcode);

      const image =
        anchor.querySelector("img")?.getAttribute("src") ||
        anchor.querySelector("img")?.getAttribute("srcset")?.split(" ")[0] ||
        "";

      if (!image || !image.includes("cdninstagram.com")) {
        return;
      }

      const alt = anchor.querySelector("img")?.getAttribute("alt") || "";
      posts.push({
        shortcode,
        image,
        alt,
        permalink: `https://www.instagram.com/p/${shortcode}/`
      });
    });

    return posts;
  });
}

async function main() {
  const browser = await launchBrowser();
  const page = await browser.newPage({
    viewport: { width: 1280, height: 900 },
    userAgent:
      "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36"
  });

  try {
    await page.goto(PROFILE_URL, { waitUntil: "networkidle", timeout: 90000 });
    await page.waitForTimeout(4000);

    let posts = await extractPosts(page);
    if (posts.length < 6) {
      await page.mouse.wheel(0, 2500);
      await page.waitForTimeout(2500);
      posts = await extractPosts(page);
    }

    const items = posts.slice(0, 12).map((post, index) => ({
      category: "Instagram",
      type: "image",
      title: post.alt?.trim() || `Rising Voices Rwanda on Instagram ${index + 1}`,
      src: post.image,
      permalink: post.permalink
    }));

    fs.writeFileSync(
      OUTPUT_PATH,
      JSON.stringify({ profile: PROFILE_URL, count: items.length, items }, null, 2),
      "utf8"
    );

    console.log(JSON.stringify({ count: items.length, items }, null, 2));
  } finally {
    await browser.close();
  }
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
