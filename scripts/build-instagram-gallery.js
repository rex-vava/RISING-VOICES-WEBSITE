const postUrls = [
  "https://www.instagram.com/p/DaQncNuMl5T/",
  "https://www.instagram.com/p/DYVESkMjOPE/",
  "https://www.instagram.com/p/DYT7aIJDKei/",
  "https://www.instagram.com/reel/DX_gOnJCI89/",
  "https://www.instagram.com/p/DX7OmgFjBez/",
  "https://www.instagram.com/p/DXy7G-UjL32/",
  "https://www.instagram.com/p/DXv7-k9jGfr/",
  "https://www.instagram.com/p/DXrAL_XjKz7/",
  "https://www.instagram.com/p/DXo_ylzDKIt/",
  "https://www.instagram.com/p/DXksOsYDCHC/",
  "https://www.instagram.com/p/DXb0huSDJFB/",
  "https://www.instagram.com/p/DXZT9xVjEFc/"
];

const categories = [
  "Trainings",
  "Debate Competitions",
  "Workshops",
  "Non-Residential Camps",
  "School Visits",
  "Community Outreach",
  "Volunteer Activities",
  "International Exchanges"
];

async function fetchOembed(url) {
  const endpoint = `https://api.instagram.com/oembed?url=${encodeURIComponent(url)}&omitscript=true`;
  const response = await fetch(endpoint, {
    headers: {
      "User-Agent": "Mozilla/5.0"
    }
  });
  if (!response.ok) {
    throw new Error(`oEmbed ${response.status} for ${url}`);
  }
  return response.json();
}

async function main() {
  const items = [];
  for (let index = 0; index < postUrls.length; index += 1) {
    const url = postUrls[index];
    try {
      const data = await fetchOembed(url);
      items.push({
        category: categories[index % categories.length],
        type: url.includes("/reel/") ? "video" : "image",
        title: data.title || `Rising Voices Rwanda highlight ${index + 1}`,
        src: data.thumbnail_url,
        permalink: url,
        instagramEmbedHtml: data.html
      });
      console.error("ok", url);
    } catch (error) {
      console.error("fail", url, error.message);
    }
  }
  console.log(JSON.stringify({ count: items.length, items }, null, 2));
}

main();
