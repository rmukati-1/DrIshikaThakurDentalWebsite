#!/usr/bin/env python3
"""Parse Dr Ishika Thakur Google Maps listing for rating + review count + recent reviews."""
from __future__ import annotations

import json
import re
import sys
import urllib.request

URL = "https://www.google.com/maps/search/Dr+Ishika+Thakur+10+Annapurna+Road+Indore"
HEADERS = {
    "User-Agent": (
        "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) "
        "AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"
    ),
    "Accept-Language": "en-US,en;q=0.9",
}


def fetch_html() -> str:
    req = urllib.request.Request(URL, headers=HEADERS)
    with urllib.request.urlopen(req, timeout=30) as resp:
        return resp.read().decode("utf-8", "replace")


def walk(obj):
    if isinstance(obj, list):
        for item in obj:
            yield from walk(item)
    elif isinstance(obj, dict):
        yield obj
        for item in obj.values():
            yield from walk(item)


def main() -> int:
    html = fetch_html()
    m = re.search(r"window\.APP_INITIALIZATION_STATE\s*=\s*(\[\[.*?\]\]);", html, re.S)
    if not m:
        print("Could not find APP_INITIALIZATION_STATE", file=sys.stderr)
        return 1

    state = json.loads(m.group(1))

    rating = None
    review_count = None
    reviews: list[dict] = []

    for node in walk(state):
        if not isinstance(node, dict):
            continue
        if rating is None and node.get("rating") is not None and node.get("userRatingCount") is not None:
            rating = node.get("rating")
            review_count = node.get("userRatingCount")
        text = node.get("text") or node.get("originalText")
        if isinstance(text, dict):
            text = text.get("text")
        author = node.get("authorAttribution") or {}
        name = author.get("displayName") if isinstance(author, dict) else None
        if (
            isinstance(text, str)
            and isinstance(name, str)
            and len(text) > 20
            and node.get("rating") in (4, 5, 4.0, 5.0)
        ):
            reviews.append(
                {
                    "name": name,
                    "text": text,
                    "rating": int(node.get("rating", 5)),
                    "date": node.get("relativePublishTimeDescription") or "Google Review",
                }
            )

    # dedupe by name+text prefix
    seen = set()
    unique = []
    for r in reviews:
        key = (r["name"], r["text"][:60])
        if key in seen:
            continue
        seen.add(key)
        unique.append(r)

    out = {
        "rating": rating,
        "reviewCount": review_count,
        "reviews": unique[:12],
    }
    print(json.dumps(out, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
