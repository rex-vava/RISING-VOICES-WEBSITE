const fs = require("fs");

const html = fs.readFileSync("instagram-page.html", "utf8");
const shortcodes = new Set();
const imageUrls = new Set();

const shortcodeRegex = /"shortcode":"([A-Za-z0-9_-]+)"/g;
let match;
while ((match = shortcodeRegex.exec(html)) !== null) {
  shortcodes.add(match[1]);
}

const displayRegex = /"display_url":"([^"]+)"/g;
while ((match = displayRegex.exec(html)) !== null) {
  imageUrls.add(
    match[1].replace(/\\u0026/g, "&").replace(/\\\//g, "/")
  );
}

const scontentRegex = /https:\\\/\\\/scontent[^"\\]+/g;
while ((match = scontentRegex.exec(html)) !== null) {
  imageUrls.add(match[0].replace(/\\\//g, "/").replace(/\\u0026/g, "&"));
}

console.log("shortcodes", shortcodes.size);
[...shortcodes].slice(0, 20).forEach((code) => console.log(code));
console.log("images", imageUrls.size);
[...imageUrls].slice(0, 20).forEach((url) => console.log(url));
