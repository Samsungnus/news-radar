import json
import re
import urllib.request
import xml.etree.ElementTree as ET
from concurrent.futures import ThreadPoolExecutor
from datetime import datetime, timezone
from pathlib import Path

root = Path(__file__).resolve().parents[1]
channels = json.loads((root / "youtube-channels.json").read_text(encoding="utf-8"))
output = root / "latest-videos.json"
try:
    previous = json.loads(output.read_text(encoding="utf-8")).get("videos", {})
except (OSError, ValueError, AttributeError):
    previous = {}
ns = {
    "atom": "http://www.w3.org/2005/Atom",
    "yt": "http://www.youtube.com/xml/schemas/2015",
}


def fetch_video(item):
    handle, channel_id = item
    try:
        url = f"https://www.youtube.com/feeds/videos.xml?channel_id={channel_id}"
        request = urllib.request.Request(url, headers={"User-Agent": "News Radar RSS reader"})
        with urllib.request.urlopen(request, timeout=10) as response:
            feed = ET.fromstring(response.read(1_000_000))
        videos = []
        for entry in feed.findall("atom:entry", ns):
            video_id = entry.findtext("yt:videoId", "", ns)
            channel = entry.findtext("yt:channelId", "", ns)
            title = entry.findtext("atom:title", "", ns).strip()
            published = entry.findtext("atom:published", "", ns)
            if channel == channel_id and re.fullmatch(r"[\w-]{11}", video_id) and title and published:
                date = datetime.fromisoformat(published)
                if date.tzinfo and date <= datetime.now(timezone.utc):
                    videos.append({"id": video_id, "title": title, "published": date.isoformat()})
        if not videos:
            raise ValueError("No matching video entries")
        return handle, max(videos, key=lambda video: video["published"])
    except (OSError, ValueError, ET.ParseError) as error:
        print(f"{handle}: {error}")
        return handle, None


with ThreadPoolExecutor(max_workers=7) as executor:
    results = dict(executor.map(fetch_video, channels.items()))
videos = {handle: results[handle] or previous[handle] for handle in channels
          if results[handle] or handle in previous}
updated = sum(video is not None for video in results.values())
print(f"YouTube: {updated}/{len(channels)} feeds fetched, {len(videos)} channels available")
if not updated:
    raise SystemExit(1)
output.write_text(json.dumps({"videos": videos}, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
