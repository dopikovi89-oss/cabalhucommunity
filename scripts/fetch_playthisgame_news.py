
import json
import re
import time
from pathlib import Path
from datetime import datetime, timezone
from html import unescape
from html.parser import HTMLParser
from urllib.request import Request, urlopen
from urllib.parse import urljoin, urlsplit

BASE = "https://cabaleu.playthisgame.com"
LIST_URL = BASE + "/en/news/List"
OUTPUT = Path("assets/live-news.json")
MAX_ITEMS = 200
TIMEOUT = 25

IMAGE_EXTENSIONS = (".jpg", ".jpeg", ".png", ".webp", ".gif")


def valid_image(url):
    if not isinstance(url, str):
        return False

    url = unescape(url).strip().strip('"').strip("'")

    if not url or url.startswith("data:"):
        return False

    absolute = urljoin(BASE, url)
    parsed = urlsplit(absolute)
    path = parsed.path.lower()

    if parsed.scheme not in ("http", "https"):
        return False

    if not path.endswith(IMAGE_EXTENSIONS):
        return False

    blocked = (
        "empty.png",
        "logo",
        "favicon",
        "sprite",
        "flag",
        "facebook",
        "twitter",
        "youtube",
        "instagram",
        "ico_ptg_gray",
        "/layout/gbn/",
    )

    if any(word in path for word in blocked):
        return False

    return absolute


class NewsParser(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)

        self.links = []
        self.titles = []
        self.current_title = False

        self.meta = {}
        self.images = []
        self.article_images = []
        self.image_links = []

        self.news_detail_depth = 0

        self.text_parts = []
        self.json_scripts = []
        self.in_json_script = False
        self.json_buffer = []

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)

        if tag == "div":
            classes = (attrs.get("class") or "").lower().split()

            if "news_detail" in classes:
                self.news_detail_depth = 1
            elif self.news_detail_depth > 0:
                self.news_detail_depth += 1

        if tag == "a":
            href = attrs.get("href") or ""

            if isinstance(href, str):
                if re.search(r"/en/(all|news)/Content/", href):
                    self.links.append(urljoin(BASE, href))

                image_link = valid_image(href)
                if image_link:
                    self.image_links.append(image_link)

        if tag in ("h1", "h2"):
            self.current_title = True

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
            candidates = [
                attrs.get("data-src"),
                attrs.get("data-original"),
                attrs.get("data-lazy-src"),
                attrs.get("data-lazy"),
                attrs.get("src"),
            ]

            if attrs.get("srcset"):
                srcset = attrs["srcset"]
                if isinstance(srcset, str):
                    candidates.append(
                        srcset.split(",")[0].strip().split(" ")[0]
                    )

            for candidate in candidates:
                image = valid_image(candidate)

                if image:
                    self.images.append(image)

                    if self.news_detail_depth > 0:
                        self.article_images.append(image)

                    break

        if tag == "script" and "ld+json" in (
            attrs.get("type") or ""
        ).lower():
            self.in_json_script = True
            self.json_buffer = []

    def handle_endtag(self, tag):
        if tag in ("h1", "h2"):
            self.current_title = False

        if tag == "div" and self.news_detail_depth > 0:
            self.news_detail_depth -= 1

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
            return parsed.replace(
                tzinfo=timezone.utc
            ).isoformat()
        except ValueError:
            continue

    return ""


def find_json_date(value, keys):
    if isinstance(value, dict):
        for key, item in value.items():
            if key.lower() in keys and isinstance(item, str):
                result = normalize_date(item)

                if result:
                    return result

            result = find_json_date(item, keys)

            if result:
                return result

    elif isinstance(value, list):
        for item in value:
            result = find_json_date(item, keys)

            if result:
                return result

    return ""


def find_json_image(value):
    if isinstance(value, dict):
        for key, item in value.items():
            if key.lower() == "image":
                if isinstance(item, str):
                    result = valid_image(item)

                    if result:
                        return result

                elif isinstance(item, (dict, list)):
                    result = find_json_image(item)

                    if result:
                        return result

            result = find_json_image(item)

            if result:
                return result

    elif isinstance(value, list):
        for item in value:
            result = find_json_image(item)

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
            result = find_json_date(
                json.loads(raw),
                {
                    "datepublished",
                    "datecreated",
                    "uploaddate"
                }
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
    # A cikk saját képét keressük először.
    for candidate in parser.article_images:
        image = valid_image(urljoin(page_url, candidate))

        if image:
            return image

    # JSON-LD képek.
    for raw in parser.json_scripts:
        try:
            image = find_json_image(json.loads(raw))

            if image:
                return image

        except (json.JSONDecodeError, TypeError):
            continue

    # Egyéb képek, de csak a tiltott általános képek nélkül.
    for candidate in parser.images:
        image = valid_image(urljoin(page_url, candidate))

        if image:
            return image

    # Metaadatok csak a végén.
    for key in (
        "og:image",
        "og:image:url",
        "twitter:image",
        "twitter:image:src",
        "image",
    ):
        candidate = parser.meta.get(key)

        if candidate:
            image = valid_image(urljoin(page_url, candidate))

            if image:
                return image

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

    for index, url in enumerate(
        links[:MAX_ITEMS], start=1
    ):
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

            image = find_image(parser, url)

            # Régi általános ikonokat nem őrzünk meg.
            if not image:
                old_image = valid_image(previous.get("image", ""))
                image = old_image or ""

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
                f"article images: {len(parser.article_images)} | "
                f"image: {image or 'NOT FOUND'}"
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

    unique_images = len({
        item.get("image")
        for item in items
        if item.get("image")
    })

    print("-----------------------------------")
    print(f"Saved {len(items)} CABAL EU news items.")
    print(f"Items with dates: {dated}")
    print(f"Items with images: {pictured}")
    print(f"Unique image URLs: {unique_images}")
    print("-----------------------------------")


if __name__ == "__main__":
    main()
