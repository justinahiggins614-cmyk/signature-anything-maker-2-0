#!/usr/bin/env python3
"""Website Maker 2.0 — deterministic site-plan generator (complete-set piece).

Same name + type always produces the same plan and seed, so output can be
verified. This mirrors the browser maker (maker.js); the browser maker is
the one that emits the actual website files. No network, no secrets.
By Anonymous of Peace. Free forever.
"""
import argparse
import json
import re
import sys

TYPES = ["database", "calculator", "generator", "ai", "lab",
         "command", "math", "tool", "docs"]
FEATURES = ["search", "stats", "charts", "cards", "breadcrumbs", "help",
            "settings", "animations", "print", "keyboard"]
FILES = ["index.html", "design-tokens.css", "design-system.css",
         "components.css", "animations.css", "responsive.css",
         "accessibility.css", "theme.js", "navigation.js", "app.js",
         "favicon.svg", "accessible.txt", "site-config.json", "README.txt"]


def slugify(name: str) -> str:
    slug = re.sub(r"[^a-z0-9]+", "-", name.lower()).strip("-")[:60]
    return slug or "my-site"


def seed_of(text: str) -> int:
    """FNV-1a 32-bit, same as maker.js seedOf."""
    h = 2166136261
    for ch in text:
        h ^= ord(ch)
        h = (h * 16777619) & 0xFFFFFFFF
    return h


def plan(name: str, site_type: str, personality: str = "jah-n-boundless") -> dict:
    if site_type not in TYPES:
        raise ValueError(f"type must be one of {TYPES}")
    slug = slugify(name)
    return {
        "name": name,
        "slug": slug,
        "type": site_type,
        "personality": personality,
        "seed": seed_of(f"{slug}|{site_type}"),
        "files": FILES,
        "fileCount": len(FILES),
        "features": FEATURES,
        "acceptanceChecks": 13,
        "standalone": True,
        "externalCalls": 0,
        "author": "Anonymous of Peace",
        "free": True,
        "note": "Plan only. Generate the real files with index.html (Website Maker 2.0) or maker.js generateSite().",
    }


def main(argv=None) -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--name", default="Singularity 2.0")
    parser.add_argument("--type", default="ai", choices=TYPES)
    parser.add_argument("--personality", default="jah-n-boundless")
    parser.add_argument("--out", default="", help="optional path to write JSON")
    args = parser.parse_args(argv)
    result = plan(args.name, args.type, args.personality)
    text = json.dumps(result, indent=2)
    print(text)
    if args.out:
        with open(args.out, "w", encoding="utf-8") as fh:
            fh.write(text + "\n")
    return 0


if __name__ == "__main__":
    sys.exit(main())
