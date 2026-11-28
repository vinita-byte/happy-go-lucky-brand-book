"""Regenerate public brand editions from the canonical Markdown; --check detects drift."""

import argparse
from pathlib import Path
import xml.etree.ElementTree as ET


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true")
    args = parser.parse_args()
    root = Path(__file__).resolve().parent.parent
    source = (root / "HAPPY_GO_LUCKY_BRAND_BOOK.md").read_text()
    namespace = "https://happygolucky.example/schema/brand-book"
    ET.register_namespace("", namespace)
    xml_path = root / "public/brand-book.xml"
    document = ET.parse(xml_path).getroot()
    content = document.find(f"{{{namespace}}}content")
    if content is None:
        raise ValueError("XML brand book is missing its content element")
    content.text = source
    xml = '<?xml version="1.0" encoding="UTF-8"?>\n'
    xml += ET.tostring(document, encoding="unicode") + "\n"
    editions = {
        "public/brand-book.md": source,
        "public/brand-book.txt": source,
        "public/llms-full.txt": source,
        "public/brand-book.xml": xml,
        "public/brand-book.dxt": (
            "DXT-DOCUMENT: 1.0\n"
            "TITLE: Happy Go Lucky Brand Book\n"
            "CONTENT-TYPE: text/markdown\n"
            "CANONICAL-DOCUMENT: brand-book.md\n"
            "NOTE: Custom text document, not a standard DXT extension package.\n\n"
            + source
        ),
    }
    stale = []
    for name, text in editions.items():
        path = root / name
        if args.check:
            if not path.exists() or path.read_text() != text:
                stale.append(name)
        else:
            path.write_text(text)
    if stale:
        raise SystemExit("Out-of-sync brand resources: " + ", ".join(stale))
    print("All five brand editions match the canonical Markdown." if args.check else "Updated five public brand editions.")


if __name__ == "__main__":
    main()
