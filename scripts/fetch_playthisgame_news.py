
import json
import re
from pathlib import Path
from datetime import datetime, timezone
from urllib.request import Request, urlopen
from html.parser import HTMLParser
from urllib.parse import urljoin

BASE = "https://cabaleu.playthisgame.com"
LIST_URL = BASE + "/en/news/List"
OUTPUT = Path("assets/live-news.json")
MAX_ITEMS = 200

class NewsParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.links = []
        self.current = None
        self.title = False
        self.titles = []

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        href = attrs.get("href", "")
        if tag == "a" and href and re.search(r"/en/(all|news)/Content/", href):
            self.links.append(urljoin(BASE, href))
        if tag in ("h1", "h2"):
            self.title = True

    def handle_endtag(self, tag):
        if tag in ("h1", "h2"):
            self.title = False

    def handle_data(self, data):
        if self.title and data.strip():
            self.titles.append(data.strip())

def fetch(url):
    request = Request(url, headers={"User-Agent": "Mozilla/5.0"})
    with urlopen(request, timeout=25) as response:
        return response.read().decode("utf-8", errors="replace")

def main():
    parser = NewsParser()
    parser.feed(fetch(LIST_URL))

    links = list(dict.fromkeys(parser.links))
    if not links:
        raise RuntimeError("No news links found on official CABAL EU page.")

    old = []
    if OUTPUT.exists():
        try:
            old = json.loads(OUTPUT.read_text(encoding="utf-8"))
        except (json.JSONDecodeError, OSError):
            old = []

    old_by_url = {
        item.get("url"): item for item in old
        if isinstance(item, dict) and item.get("url")
    }

    items = []
    for url in links[:MAX_ITEMS]:
        try:
            page = NewsParser()
            page.feed(fetch(url))
            title = " ".join(page.titles).strip()
            if not title:
                continue

            item = old_by_url.get(url, {})
            items.append({
                "title": title,
                "url": url,
                "date": item.get("date", ""),
                "source": "CABAL EU",
                "region": "EU",
                "updated_at": datetime.now(timezone.utc).isoformat()
            })
        except Exception as error:
            print(f"Skipped {url}: {error}")

    if not items:
        raise RuntimeError("No news articles could be read.")

    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    OUTPUT.write_text(
        json.dumps(items, ensure_ascii=False, indent=2),
        encoding="utf-8"
    )
    print(f"Saved {len(items)} CABAL EU news items.")

if __name__ == "__main__":
    main()
