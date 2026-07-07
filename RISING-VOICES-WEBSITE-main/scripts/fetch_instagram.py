import json
import sys

try:
    import instaloader
except ImportError:
    print(json.dumps({"error": "instaloader not installed"}))
    sys.exit(1)

L = instaloader.Instaloader(
    download_pictures=False,
    download_videos=False,
    download_video_thumbnails=False,
    download_geotags=False,
    download_comments=False,
    save_metadata=False,
    compress_json=False,
)

try:
    profile = instaloader.Profile.from_username(L.context, "risingvoices_rwanda")
    items = []
    for index, post in enumerate(profile.get_posts()):
        if index >= 12:
            break
        caption = (post.caption or "Rising Voices Rwanda").replace("\n", " ").strip()
        items.append(
            {
                "category": "Instagram",
                "type": "video" if post.is_video else "image",
                "title": caption[:80] if caption else f"Instagram post {index + 1}",
                "src": post.url,
                "permalink": f"https://www.instagram.com/p/{post.shortcode}/",
            }
        )
    print(json.dumps({"count": len(items), "items": items}, indent=2))
except Exception as error:
    print(json.dumps({"error": str(error)}))
    sys.exit(1)
