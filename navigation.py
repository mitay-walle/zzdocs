"""Use Material's navigation subtitles for technical identifiers."""
import re
from pathlib import PurePosixPath


def on_page_content(html, page, config, **kwargs):
    key = PurePosixPath(page.file.src_uri).name.split(".")[0]
    entry = config.extra["nav_codes"].get(key)
    if entry:
        page.title = entry[config.theme["language"]]
        page.meta["subtitle"] = entry["code"]
    else:
        # The first metadata field is the table, section or command identifier.
        match = re.search(r'<div class="zz-meta"><span>[^<]*<code>([^<]+)</code>', html)
        if match:
            page.meta["subtitle"] = match[1]
    return html
