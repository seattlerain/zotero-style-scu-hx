# <img src="addon/chrome/content/icons/favicon.png" width="32" height="32" alt="" align="absmiddle"> Ethereal Style (SCU / West China ranking fork)

[中文 README](README.md)

> Enjoy reading your papers!

This is a fork of [MuiseDestiny/zotero-style](https://github.com/MuiseDestiny/zotero-style) with two journal ranking systems embedded: **Sichuan University (SCU)** and **West China Hospital, Sichuan University**. The new rankings work without an easyScholar secret key.

## What's different

| | Upstream | This fork |
|---|---|---|
| Ranking source | easyScholar online API only (secretKey required) | **Embedded local tables first**, easyScholar as optional fallback |
| New fields | — | `scu` (Sichuan University), `hxu` (West China Hospital) |
| secretKey needed | Yes, or Publication Tags is empty | **No** for scu / hxu |
| Matching | Journal title | **ISSN → eISSN → normalized title** |

Existing fields (sci, sciif, ccf, …) still work: add your easyScholar secretKey and the plugin falls back to the online API for anything the local tables don't cover.

## New fields

- **`scu`** — Sichuan University journal classification (2021), grades `A / A- / B / C / D / E`, 4376 journals. Shown as `SCU A`, `SCU B`, etc.
- **`hxu`** — "High-quality Scientific Journals, HX Classification Scheme (2022)" from West China Hospital, grades `HXA`–`HXE`, 9646 journals. Shown as `HX A`, `HX B`, etc.

> Some journals appear at multiple grades in the West China table because they are ranked per discipline. This fork keeps the **highest grade per ISSN**.

## Installation

Download `zotero-style-scu-hx.xpi` from [Releases](https://github.com/seattlerain/zotero-style-scu-hx/releases):

1. In Zotero, open Tools → Plugins.
2. Click the gear icon (upper-right) → Install Plugin From File.
3. Select the `.xpi` and restart Zotero.

> **Since v2.6.8 the add-on ID is `zotero-style-scu-hx@seattlerain.github.io`**, so it coexists with the upstream `zoterostyle@polygon.org` instead of replacing it.  
> The old ID could be reported as "Disabled by Zotero" on some Zotero 10 installs; the new ID enables normally.  
> Uninstall any older build first. This is a fork and will not receive upstream updates.

## Usage

1. In Zotero, enable the **Publication Tags** column via View → Columns.
2. Rankings match automatically using: item `ISSN` → `eISSN:` in the Extra field → normalized publication title.
3. For unmatched items: select papers → right-click → Style → Update Publication Tags.

**Color tiers** (configurable `rankColors`, 6 tiers): 1 = A/HXA (red), 2 = A-/HXB, 3 = B/HXC, 4 = C/HXD, 5 = D/HXE, 6 = E (purple).

**Column settings**: right-click the Publication Tags column header → Column Settings. Defaults already include `scu, hxu` in Fields, 6 colors, and `scu, hxu, sci, -sciif` in Sort By.

> Upgrading from an older install: if `scu`/`hxu` are missing from Fields, add them manually or reset the column to defaults.

## Build from source

```bash
git clone https://github.com/seattlerain/zotero-style-scu-hx.git
cd zotero-style-scu-hx
npm install
npm run build-prod
```

Output: `builds/zotero-style.xpi`.

## Data pipeline

The two JSON files in `addon/chrome/content/data/` were extracted from PDFs:

1. `workbuddy-pdf` converts the PDF to Markdown.
2. `data/parse_ranks.py` extracts title / ISSN / grade.
3. `data/build_plugin_data.py` builds ISSN / eISSN / title indexes, deduplicating by highest grade.
4. `src/modules/localRanks.ts` imports the JSON so it is bundled into the plugin — no runtime file reads.

## Credits

- Upstream plugin [MuiseDestiny/zotero-style](https://github.com/MuiseDestiny/zotero-style) (AGPL-3.0).
- Ranking data: Sichuan University and West China Hospital official classification documents.

Licensed under AGPL-3.0.
