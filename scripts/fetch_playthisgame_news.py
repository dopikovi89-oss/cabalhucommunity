
import json
import re
import time
from pathlib import Path
from datetime import datetime, timezone
from html import unescape
from html.parser import HTMLParser
from urllib.request import Request, urlopen
from urllib.parse import urljoin

BASE = "https://cabaleu.playthisgame.com"
LIST_URL = BASE + "/en/news/List"
OUTPUT = Path("assets/live-news.json")
MAX_ITEMS = 200
TIMEOUT = 25


class NewsParser(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.links = []
        self.titles = []
        self.current_title = False
        self.seen_heading = False
        self.text_parts = []
        self.meta = {}
        self.images = []
        self.article_images = []
        self.json_scripts = []
        self.in_json_script = False
        self.json_buffer = []

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)

        if tag == "a":
            href = attrs.get("href") or ""
            if isinstance(href, str) and re.search(
                r"/en/(all|news)/Content/", href
            ):
                self.links.append(urljoin(BASE, href))

        if tag in ("h1", "h2"):
            self.current_title = True
            self.seen_heading = True

        if tag == "meta":
            key = (
                attrs.get("property")
                or attrs.get("name")
                or attrs.get("itemprop")
                or ""
            ).lower()
            value = (attrs.get("content") or "").strip()
            if key and value:
                self.meta[key] = value

        if tag == "time":
            value = (attrs.get("datetime") or "").strip()
            if value:
                self.meta.setdefault("time_datetime", value)

        if tag == "img":
            image = (
                attrs.get("src")
                or attrs.get("data-src")
                or attrs.get("data-original")
                or attrs.get("data-lazy-src")
                or ""
            )

            image = image.strip() if isinstance(image, str) else ""

            if not image and attrs.get("srcset"):
                srcset = attrs["srcset"]
                if isinstance(srcset, str):
                    image = srcset.split(",")[0].strip().split(" ")[0]

            if image:
                self.images.append(image)
                if self.seen_heading:
                    self.article_images.append(image)

        if tag == "script" and "ld+json" in (
            attrs.get("type") or ""
        ).lower():
            self.in_json_script = True
            self.json_buffer = []

    def handle_endtag(self, tag):
        if tag in ("h1", "h2"):
            self.current_title = False

        if tag == "script" and self.in_json_script:
            content = "".join(self.json_buffer).strip()
            if content:
                self.json_scripts.append(content)
            self.in_json_script = False
            self.json_buffer = []

    def handle_data(self, data):
        value = data.strip()

        if value:
            self.text_parts.append(value)

        if self.current_title and value:
            self.titles.append(value)

        if self.in_json_script:
            self.json_buffer.append(data)


def fetch(url):
    request = Request(
        url,
        headers={
            "User-Agent": (
                "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
                "AppleWebKit/537.36 Chrome/120 Safari/537.36"
            ),
            "Accept": "text/html,application/xhtml+xml"
        }
    )

    with urlopen(request, timeout=TIMEOUT) as response:
        encoding = response.headers.get_content_charset() or "utf-8"
        return response.read().decode(encoding, errors="replace")


def normalize_date(value):
    if not value:
        return ""

    value = unescape(str(value)).strip()
    value = re.sub(r"\s+", " ", value)

    try:
        parsed = datetime.fromisoformat(
            value.replace("Z", "+00:00")
        )
        if parsed.tzinfo is None:
            parsed = parsed.replace(tzinfo=timezone.utc)
        return parsed.isoformat()
    except ValueError:
        pass

    formats = [
        "%m/%d/%Y %I:%M:%S %p",
        "%m/%d/%Y %I:%M %p",
        "%m/%d/%Y",
        "%Y-%m-%dT%H:%M:%S%z",
        "%Y-%m-%dT%H:%M:%S",
        "%Y-%m-%d",
        "%B %d, %Y",
        "%b %d, %Y",
    ]

    for fmt in formats:
        try:
            parsed = datetime.strptime(value, fmt)
            return parsed.replace(tzinfo=timezone.utc).isoformat()
        except ValueError:
            continue

    return ""


def inspect_json(value, keys):
    if isinstance(value, dict):
        for key, item in value.items():
            if key.lower() in keys:
                if isinstance(item, str):
                    result = normalize_date(item)
                    if result:
                        return result

            result = inspect_json(item, keys)
            if result:
                return result

    elif isinstance(value, list):
        for item in value:
            result = inspect_json(item, keys)
            if result:
                return result

    return ""


def find_date(parser):
    keys = [
        "article:published_time",
        "datepublished",
        "date",
        "pubdate",
        "publishdate",
        "time_datetime",
        "datecreated",
    ]

    for key in keys:
        result = normalize_date(parser.meta.get(key))
        if result:
            return result

    for raw in parser.json_scripts:
        try:
            result = inspect_json(
                json.loads(raw),
                {"datepublished", "datecreated", "uploaddate"}
            )
            if result:
                return result
        except (json.JSONDecodeError, TypeError):
            continue

    text = " ".join(parser.text_parts)

    patterns = [
        r"\b\d{1,2}/\d{1,2}/\d{4}\s+\d{1,2}:\d{2}(?::\d{2})?\s*[AP]M\b",
        r"\b\d{1,2}/\d{1,2}/\d{4}\b",
        r"\b\d{4}-\d{2}-\d{2}(?:[T ]\d{2}:\d{2}(?::\d{2})?(?:Z|[+-]\d{2}:?\d{2})?)?\b",
        r"\b(?:January|February|March|April|May|June|July|August|September|October|November|December)\s+\d{1,2},\s+\d{4}\b",
    ]

    for pattern in patterns:
        match = re.search(pattern, text, re.IGNORECASE)
        if match:
            result = normalize_date(match.group(0))
            if result:
                return result

    return ""


def find_image(parser, page_url):
    candidates = []

    for key in (
        "og:image",
        "og:image:url",
        "twitter:image",
        "twitter:image:src",
        "image",
    ):
        value = parser.meta.get(key)
        if value:
            candidates.append(value)

    candidates.extend(parser.article_images)
    candidates.extend(parser.images)

    for candidate in candidates:
        if not isinstance(candidate, str):
            continue

        candidate = unescape(candidate).strip()

        if not candidate or candidate.startswith("data:"):
            continue

        absolute = urljoin(page_url, candidate)
        lowered = absolute.lower()

        if not lowered.startswith(("http://", "https://")):
            continue

        if any(word in lowered for word in (
            "logo", "favicon", "sprite", "flag",
            "facebook", "twitter", "youtube", "instagram"
        )):
            continue

        return absolute

    for raw in parser.json_scripts:
        try:
            value = inspect_json(
                json.loads(raw),
                {"image"}
            )
            if value:
                return urljoin(page_url, value)
        except (json.JSONDecodeError, TypeError):
            continue

    return ""


def read_old_items():
    if not OUTPUT.exists():
        return []

    try:
        data = json.loads(
            OUTPUT.read_text(encoding="utf-8")
        )
        return data if isinstance(data, list) else []
    except (json.JSONDecodeError, OSError):
        print("Warning: old JSON could not be read.")
        return []


def main():
    old_items = read_old_items()

    old_by_url = {
        item.get("url"): item
        for item in old_items
        if isinstance(item, dict) and item.get("url")
    }

    print("Downloading official CABAL EU news list...")

    list_parser = NewsParser()
    list_parser.feed(fetch(LIST_URL))

    links = list(dict.fromkeys(list_parser.links))

    if not links:
        raise RuntimeError(
            "No news links found on official CABAL EU page."
        )

    print(f"Found {len(links)} news links.")

    items = []

    for index, url in enumerate(links[:MAX_ITEMS], start=1):
        previous = old_by_url.get(url, {})

        try:
            parser = NewsParser()
            parser.feed(fetch(url))

            title = " ".join(parser.titles).strip()

            if not title:
                title = previous.get("title", "")

            if not title:
                print(f"Skipped article without title: {url}")
                continue

            date = find_date(parser) or previous.get("date", "")
            image = find_image(parser, url) or previous.get("image", "")

            items.append({
                "title": title,
                "url": url,
                "date": date,
                "image": image,
                "source": "CABAL EU",
                "region": "EU",
                "updated_at": datetime.now(
                    timezone.utc
                ).isoformat()
            })

            print(
                f"[{index}/{min(len(links), MAX_ITEMS)}] "
                f"{title} | date: {bool(date)} | "
                f"image: {bool(image)}"
            )

        except Exception as error:
            print(f"Could not refresh {url}: {error}")

            if previous:
                items.append(previous)

        time.sleep(0.3)

    if not items:
        raise RuntimeError(
            "No news articles could be read."
        )

    OUTPUT.parent.mkdir(parents=True, exist_ok=True)

    OUTPUT.write_text(
        json.dumps(items, ensure_ascii=False, indent=2),
        encoding="utf-8"
    )

    dated = sum(bool(item.get("date")) for item in items)
    pictured = sum(bool(item.get("image")) for item in items)

    print("-----------------------------------")
    print(f"Saved {len(items)} CABAL EU news items.")
    print(f"Items with dates: {dated}")
    print(f"Items with images: {pictured}")
    print("-----------------------------------")


if __name__ == "__main__":
    main()
