const fs = require("fs");
const path = require("path");

const instagramGallery = JSON.parse(
  fs.readFileSync(path.join(__dirname, "..", "content", "instagram-gallery.json"), "utf8")
);

const instagramProfile = "https://www.instagram.com/risingvoices_rwanda/";

function updateContent(filePath) {
  const raw = fs.readFileSync(filePath, "utf8");
  const content = JSON.parse(raw);
  content.galleryItems = instagramGallery;
  content.social = content.social || {};
  content.social.instagram = instagramProfile;
  content.socialFeed = (content.socialFeed || []).map((item) =>
    item.platform === "Instagram"
      ? {
          ...item,
          title: "Latest photos and videos from Rising Voices Rwanda",
          url: instagramProfile
        }
      : item
  );
  fs.writeFileSync(filePath, JSON.stringify(content, null, 2) + "\n", "utf8");
}

updateContent(path.join(__dirname, "..", "content", "site-content.json"));
updateContent(path.join(__dirname, "..", "backend", "data", "state.json"));

console.log("Updated gallery with", instagramGallery.length, "Instagram items.");
