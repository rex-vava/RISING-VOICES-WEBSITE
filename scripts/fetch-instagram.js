const profileUrl = "https://www.instagram.com/risingvoices_rwanda/";

async function fetchProfileHtml() {
  const response = await fetch(profileUrl, {
    headers: {
      "User-Agent":
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36",
      "Accept-Language": "en-US,en;q=0.9",
      Accept:
        "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8"
    }
  });
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }
  return response.text();
}

async function fetchViaApi() {
  const response = await fetch(
    "https://www.instagram.com/api/v1/users/web_profile_info/?username=risingvoices_rwanda",
    {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36",
        "X-IG-App-ID": "936619743392459",
        "X-Requested-With": "XMLHttpRequest"
      }
    }
  );
  if (!response.ok) {
    throw new Error(`API HTTP ${response.status}`);
  }
  return response.json();
}

function extractFromHtml(html) {
  const urls = [];
  const regex = /https:\/\/[^"'\s]+cdninstagram\.com[^"'\s]+/g;
  let match;
  while ((match = regex.exec(html)) !== null) {
    urls.push(
      match[0]
        .replace(/\\u0026/g, "&")
        .replace(/&amp;/g, "&")
        .replace(/\\$/g, "")
    );
  }
  return [...new Set(urls)];
}

function extractFromApi(data) {
  const edges =
    data?.data?.user?.edge_owner_to_timeline_media?.edges ||
    data?.graphql?.user?.edge_owner_to_timeline_media?.edges ||
    [];
  return edges.map((edge, index) => {
    const node = edge.node;
    const isVideo = node.is_video;
    const image =
      node.display_url ||
      node.thumbnail_src ||
      node.thumbnail_resources?.slice(-1)[0]?.src;
    return {
      category: "Instagram",
      type: isVideo ? "video" : "image",
      title: node.edge_media_to_caption?.edges?.[0]?.node?.text?.slice(0, 80) ||
        `Instagram post ${index + 1}`,
      src: isVideo
        ? node.video_url || image
        : image,
      permalink: `https://www.instagram.com/p/${node.shortcode}/`,
      instagramUrl: `https://www.instagram.com/p/${node.shortcode}/`
    };
  });
}

async function main() {
  try {
    const apiData = await fetchViaApi();
    const items = extractFromApi(apiData);
    if (items.length) {
      console.log(JSON.stringify({ source: "api", count: items.length, items }, null, 2));
      return;
    }
  } catch (error) {
    console.error("API fetch failed:", error.message);
  }

  try {
    const html = await fetchProfileHtml();
    const urls = extractFromHtml(html).filter((url) =>
      /scontent|cdninstagram/.test(url)
    );
    const items = urls.slice(0, 24).map((url, index) => ({
      category: "Instagram",
      type: "image",
      title: `Rising Voices Rwanda highlight ${index + 1}`,
      src: url,
      permalink: profileUrl
    }));
    console.log(JSON.stringify({ source: "html", count: items.length, items }, null, 2));
  } catch (error) {
    console.error("HTML fetch failed:", error.message);
    process.exit(1);
  }
}

main();
