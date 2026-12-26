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


## Writing reference pages

- Check the relevant ZanZarah guides before editing. Use `Merge.md` for record ownership and deployment, `Events.md` and `Scripts.md` for handlers, `ModState.md` for saves, and `Portable.md`, `Designer.md` and `Localization.md` for Studio workflows. Verify differences against the matching extension and Foundation compiler.
- Test examples with the IDs shown on the page. Distinguish a mod's string ID, the game's row UID, the packed `CardId` and the inventory instance index. Link to the owning reference for details.
- Give each page one job. Match the page heading to its navigation entry. Put technical codes in the adjacent column.
- Start with the result or the exact input the reader needs. Identify the game folder, file or record before giving steps. Skip routine computer tasks.
- Write one action per numbered step. Keep installation and verification separate. State the expected result once.
- Explain project-specific names at first use. Show which input controls which output with one concrete example.
- Use compact comparisons for fields and outcomes. For images, show the individual source sprites and the assembled game atlas. For editor windows, pair a clickable screenshot with one sentence about the task.
- Keep troubleshooting and compatibility details on their own pages. Link relevant terms where they occur. Preserve data-loss warnings, version limits and genuine unknowns.
- Update both languages together. Keep identifiers, file names and heading anchors stable. Check active navigation, images and tables on narrow and wide screens.
