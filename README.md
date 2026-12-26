# ZanZarah Knowledge Base

[Read the ZanZarah Knowledge Base](https://mitay-walle.github.io/zzdocs/) · [Читать на русском](https://mitay-walle.github.io/zzdocs/ru/)

This fork documents ZanZarah's file formats, scripting language and engine behavior, including findings from Steam build 743506. It builds on [Helco's original ZZDocs project](https://github.com/Helco/zzdocs).

## Preview locally

```sh
python -m pip install -r requirements.txt
python -m mkdocs serve
```

## Translation workflow

The site uses Material for MkDocs and mkdocs-static-i18n. Keep language settings, translated navigation and Russian theme labels in `i18n.yml`. Edit English articles in `docs/*.md` and Russian articles in sibling `*.ru.md` files. Use the same relative links and stable heading IDs in both versions. Add each new English path to the navigation in `mkdocs.yml`.

Run `python -m mkdocs build --strict` and `python check_site.py` before publishing. The checks cover language pairs, canonical URLs and internal links. The Russian translation started with a local Argos Translate draft. Technical terms and wording are under review.
