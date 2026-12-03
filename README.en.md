# <img src="addon/chrome/content/icons/favicon.png" width="32" height="32" alt="" align="absmiddle"> Ethereal Style (SCU / West China ranking fork)

[中文 README](README.md)

> **Latest: [v6.0.8-scu-hx-2024](https://github.com/seattlerain/zotero-style-scu-hx/releases/tag/v6.0.8-scu-hx-2024)** — West China 2024 scheme (6 tiers), official JIF, Zotero 10 compatible.
> Releases up to `v2.6.8-scu-hx` ship the older 2022 West China table. Do not use them.

This is a fork of [MuiseDestiny/zotero-style](https://github.com/MuiseDestiny/zotero-style) with two journal ranking systems embedded: **Sichuan University (SCU)** and **West China Hospital, Sichuan University**. The new rankings work without an easyScholar secret key.

## What's different

| | Upstream | This fork |
|---|---|---|
| Ranking source | easyScholar online API only (secretKey required) | **Embedded local tables first**, easyScholar as optional fallback |
| New fields | — | `scu` (Sichuan University), `hxu` (West China Hospital) |
| secretKey needed | Yes, or Publication Tags is empty | **No** for scu / hxu |
| Matching | Journal title | **ISSN / eISSN → normalized title → journal abbreviation** |
| Zotero 10 | Startup errors, misaligned columns | Fixed by 17 compatibility patches |

Existing fields (sci, sciif, ccf, …) still work: add your easyScholar secretKey and the plugin falls back to the online API for anything the local tables don't cover.

## New fields

- **`scu`** — Sichuan University journal classification (2021), 6 tiers `A / A- / B / C / D / E`, 4376 journals. Shown as `川大 A`, `川大 A-`, …
- **`hxu`** — "High-quality Scientific Journals, HX Classification Scheme (**2024**)" from West China Hospital, 6 tiers **`HXA / HXA- / HXB / HXC / HXD / HXE`**, parsed from 15,073 table rows. Shown as `华西 A`, `华西 A-`, …

> - 175 rows printed as `hxa−` in the source are kept as a **separate `HXA-` tier**;
>   plain `HXA` covers only 7 rows (CELL / LANCET / NEJM / JAMA / NATURE / SCIENCE).
> - The source lists journals per discipline, so a title can appear at several grades;
>   this fork keeps the **highest grade** using the 6-tier order.
> - Journal abbreviations are merged into the title index and eISSN aliases into the ISSN index
>   (Zotero often stores an eISSN in the ISSN field, e.g. `Viruses` = `1999-4915`).

Data sources (PDFs provided by the maintainer):
- `2021年四川大学期刊分级 附件5 目录(1).pdf`
- `HX分级方案（2024版）.pdf` (since v6.0.8-scu-hx-2024, replacing `2022华西.pdf`)

## Impact factor

The dedicated **Impact Factor** column shows **official JIF only** (`sciif` from Clarivate JCR / easyScholar).
Journals without an official value are left blank — CWTS IPP, OpenAlex 2-year mean citedness and
similar substitutes are **never** shown as JIF. All `IPP25` substitute badges were removed from
Publication Tags as well.

> JCR / IF data is protected by copyright and licensing. Obtain official JIF via an
> institutional subscription (campus network / CARSI JCR export) or the easyScholar API;
> do not scrape aggregator sites.

## Installation

Download the latest `zotero-style-scu-hx.xpi` from [Releases](https://github.com/seattlerain/zotero-style-scu-hx/releases):

1. In Zotero, open Tools → Plugins.
2. Click the gear icon (upper-right) → Install Plugin From File.
3. Select the `.xpi` and restart Zotero.

> The add-on ID is `zotero-style-scu-hx@seattlerain.github.io`, so it coexists with the upstream
> `zoterostyle@polygon.org` instead of replacing it. Upgrading in place is fine — no need to
> uninstall first, and your column layout is preserved. This is a fork and will not receive
> upstream updates.

## Usage

1. Enable the **Publication Tags** column via View → Columns. The separate **Impact Factor**
   column is optional.
2. Rankings match automatically using: item `ISSN` (incl. eISSN aliases) → `eISSN:` in Extra
   → normalized publication title / journal abbreviation.
3. For unmatched items: select papers → right-click → Style → Update Publication Tags.

**Color tiers** (West China uses its own 6-tier palette since the 2024 scheme; SCU is unaffected):

| Tier | SCU | Color | West China | Color |
|---|---|---|---|---|
| 1 | A | `#EE0000` | HXA | `#EE0000` |
| 2 | A- | `#2F998C` | **HXA-** | `#E91E63` |
| 3 | B | `#D2A500` | HXB | `#2F998C` |
| 4 | C | `#DA6D00` | HXC | `#D2A500` |
| 5 | D | `#007BF6` | HXD | `#DA6D00` |
| 6 | E | `#8E44AD` | HXE | `#007BF6` |

**Column settings**: right-click the Publication Tags header → Column Settings.
Defaults are `scu, hxu, sciif` in Fields and `scu, hxu, sci, -sciif` in Sort By.

## Build from source (important)

`src/` on `main` is the 2.6.8-era TypeScript source inherited from upstream.
**The released `.xpi` is NOT produced by `npm run build` from that source.** The current build
starts from the official 6.0.8 release bundle and applies text patches.

Run the commands below **from the extracted Release reproduction package**
(the scripts and data live there, not on the `main` branch):

```bash
python3 scripts/fix_zotero10_compat.py <official-6.0.8.xpi> zotero-style-scu-hx.xpi
python3 scripts/install_zotero_style_scu_hx.py --keep-columns
```

The latest Release ships `zotero-style-scu-hx-2024-repro.zip` with all patch/build scripts,
the 2024/2021/IF data, parsing scripts and `README-RELEASE.md`. It contains **no credentials**;
scripts that use the Zotero local API need your own `SID` / `KEY`.

## Data pipeline

1. `workbuddy-pdf -f md-plain` converts the 2024 PDF into 6-column Markdown tables
   (`Journal | Abbrev | ISSN | eISSN | Field | Grade`; only pages 1–582 of 1116 contain tables).
2. `data/parse_hx_2024.py` parses 15,073 rows, normalizes the 6 tiers and deduplicates by highest grade.
3. Compact indexes `byIssn / byEissn / byName / byAbbrev` are produced.
4. Patch 15 inlines them into the bundle's `hx_ranks_default`; Patch 16/17 make `hxu()`
   and the renderer understand all 6 tiers.

## Zotero 10 compatibility

17 idempotent text patches fix: missing `Zotero.Promise.coroutine/defer/delay`, removed
`Zotero.CollectionTreeCache` / `window.OS.File`, the need for an ASCII-only column `dataKey`,
and the **root cause of header/content misalignment** — the `<span>` returned by
`renderCellHook` must carry `cell ${column.className}` or it never gets the
`.dataKey-treeID {flex-basis}` width rule.

## Credits

- Upstream plugin [MuiseDestiny/zotero-style](https://github.com/MuiseDestiny/zotero-style) (AGPL-3.0).
- Ranking data: Sichuan University and West China Hospital official classification documents.

Licensed under AGPL-3.0.
