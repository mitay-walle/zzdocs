"""Verify the language switcher, canonical URLs and internal links after MkDocs builds."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urljoin, urlsplit
import sys
import yaml


class Page(HTMLParser):
    def __init__(self, path):
        super().__init__()
        self.lang = self.canonical = None
        self.alternates = {}
        self.ids = set()
        self.links = []
        self.feed(path.read_text(encoding="utf-8"))

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if "id" in attrs:
            self.ids.add(attrs["id"])
        if tag == "html":
            self.lang = attrs.get("lang")
        if tag == "link" and attrs.get("rel") == "canonical":
            self.canonical = attrs["href"]
        if tag == "img" and attrs.get("src"):
            self.links.append(attrs["src"])
        if tag == "a" and attrs.get("href"):
            if "hreflang" in attrs:
                self.alternates[attrs["hreflang"]] = attrs["href"]
            self.links.append(attrs["href"])


def check(site):
    base = yaml.load(Path("mkdocs.yml").read_text(encoding="utf-8"), Loader=yaml.BaseLoader)["site_url"]
    languages = yaml.safe_load(Path("i18n.yml").read_text(encoding="utf-8"))
    locales = languages["plugins"][1]["i18n"]["languages"]
    prefixes = {lang["locale"]: "" if lang.get("default") else lang["locale"] + "/" for lang in locales}
    pages = {p.relative_to(site).as_posix()[:-10]: Page(p) for p in site.rglob("index.html")}
    errors = set()
    for doc in Path("docs").rglob("*.md"):
        if doc.name.endswith(".ru.md"):
            continue
        if not doc.with_suffix(".ru.md").is_file():
            errors.add(f"Missing Russian article for {doc}")
    for path, page in pages.items():
        url = urljoin(base, path)
        if page.lang not in prefixes or not path.startswith(prefixes[page.lang]):
            errors.add(f"{path} has unexpected language {page.lang}")
            continue
        article = path.removeprefix(prefixes[page.lang])
        if unquote(page.canonical or "") != url:
            errors.add(f"{path} has unexpected canonical URL {page.canonical}")
        for locale, prefix in prefixes.items():
            dest = prefix + article
            href = page.alternates.get(locale)
            if dest not in pages or pages[dest].lang != locale or not href or unquote(urljoin(url, href)) != urljoin(base, dest):
                errors.add(f"{path} missing counterpart {locale} at {dest}")
        for href in page.links:
            target = urlsplit(urljoin(url, href))
            if target.netloc != urlsplit(base).netloc or target.scheme not in ("http", "https"):
                continue
            key = unquote(target.path).removeprefix(urlsplit(base).path)
            if key.endswith((".events.json", ".zan.json", ".jsonl", ".xml", ".txt", ".png", ".jpg")) and (site / key).is_file() and not target.fragment:
                continue
            if key not in pages or target.fragment and unquote(target.fragment) not in pages[key].ids:
                errors.add(f"{path} -> {href}")
    if not pages or errors:
        sys.exit("Site validation failed\n" + "\n".join(sorted(errors)[:30]))
    print(f"Checked {len(pages)} pages and {sum(len(p.links) for p in pages.values())} links")


if __name__ == "__main__":
    check(Path(sys.argv[1] if len(sys.argv) > 1 else "site"))
