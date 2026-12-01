# Scholarly paper pages: how they work

Each public Zenodo paper by Davide Bragetti has one landing page at
`https://l3ragio.github.io/research/papers/<slug>/`, with the full-text PDF
next to it at `.../<slug>/paper.pdf`. The pages are built to be indexed by
Google Scholar.

Zenodo remains the archive and the DOI authority. The site mirrors the
preferred version's PDF byte for byte and points to Zenodo for every version.

## Files

| Path | Role | Edited by |
|------|------|-----------|
| `_data/paper_sources.yml` | the gate: which Zenodo concepts get a page, slug, BibTeX key, research line, verified IRIS handles, explicit exclusions | hand |
| `scripts/sync_zenodo_papers.py` | Zenodo API -> `_papers/*.md` + PDFs + inventory | - |
| `_papers/<slug>.md` | generated front matter (title, authors, dates, DOIs, abstract, versions, BibTeX, PDF hash) | **never by hand** |
| `research/papers/<slug>/paper.pdf` | byte-identical copy of the Zenodo PDF | sync only |
| `_layouts/paper.html` | the landing page | hand |
| `_includes/paper-meta.html` | `citation_*` tags + ScholarlyArticle JSON-LD (paper pages only) | hand |
| `research/papers.md` | `/research/papers/`, the index of all papers | hand |
| `_data/research_publications.yml` | editorial cards on `/research/` (`paper:` links to a generated page) | hand |
| `docs/papers/zenodo_inventory.json` | machine-readable inventory: works, versions, hashes, PDF checks, exclusions, new records | sync only |
| `scripts/validate_papers.py` | compliance and completeness checks (CI and `--live`) | - |
| `docs/papers/SCHOLAR_RECONCILIATION.md` | Zenodo / IRIS / Scholar mapping and the profile to-do list | hand |

## Publishing a new Zenodo paper

1. Publish the paper on Zenodo (open access, CC BY 4.0, one PDF). Check the
   description and the PDF first: `SCHOLAR_READINESS.md`, "Releasing a future
   paper".
2. Run the sync in report mode. A record that is not yet in the gate is
   listed as `NEW` and is **not** published:

   ```bash
   python scripts/sync_zenodo_papers.py --check
   ```

3. Add the concept record id to `_data/paper_sources.yml` with a new kebab-case
   slug (the slug becomes the permanent URL) and a BibTeX key.
4. Run the sync. It selects the latest open version that has exactly one
   PDF, verifies the download against Zenodo's MD5, records the SHA-256,
   checks the PDF (size <= 5 MB, text layer, title and authors on page 1, a
   references section) and writes the page:

   ```bash
   python scripts/sync_zenodo_papers.py
   ```

   Exit code 1 means a `PROBLEM:` line needs attention (wrong licence,
   journal/conference type needing venue review, oversized PDF, ...).
5. Optionally add an editorial card to `_data/research_publications.yml`
   with `paper: <slug>`.
6. Build and validate (WSL has the Ruby toolchain on this machine):

   ```bash
   JEKYLL_ENV=production bundle exec jekyll b -d ~/l3build
   python3 scripts/validate_papers.py --site ~/l3build
   ```

7. Commit and push to `main`. CI builds, runs html-proofer **and**
   `validate_papers.py`, then deploys. A failed check blocks the deploy.
8. After deployment: `python scripts/validate_papers.py --live`, then the
   Scholar profile step in `SCHOLAR_RECONCILIATION.md`.

A new Zenodo version of an existing paper needs only steps 4, 6 and 7. The
sync replaces the PDF and updates the version table and `last_modified_at`.

The sync is idempotent. A second run with nothing new on Zenodo prints
`No changes.` and touches no file, so the sitemap `lastmod` moves only on
real changes.

## The doctoral thesis (not a Zenodo paper)

The thesis lives at `/research/thesis/` and is maintained by hand in
`_data/thesis.yml` from its authoritative record, IRIS Sapienza 11573/1780148.
It is deliberately outside `paper_sources.yml` and the sync script. To update
it, re-read the IRIS page, edit `_data/thesis.yml` (title, abstract, files,
dates), and run the validator. The page never hosts a PDF; it carries
dissertation tags only; it must not claim that a degree was conferred (the
validator checks all three).

## Other tools

| Command | Purpose |
|---------|---------|
| `python3 scripts/validate_papers.py [--site DIR \| --live]` | Scholar compliance for every gated paper and the thesis |
| `python3 scripts/indexing_report.py [--write]` | Per-item status table (measured plus recorded fields) |
| `python3 scripts/check_overflow.py --site DIR [--all-papers]` | Horizontal overflow at 320 to 1280 px; run before a release. In Git Bash set `MSYS_NO_PATHCONV=1` when passing `--pages /x/` |
| `gsc_client.py audit --all --write` (in the `l3ragio-gsc` venv) | Search Console API: sitemap state, URL Inspection of the paper pages and navigation pages, search performance; writes `gsc_status.json` and `GSC_STATUS.md` |

Sitemap `lastmod` comes from git history (`_plugins/pages-lastmod-hook.rb`),
so it moves only when a page's source changes. A generated paper page carries
its own `last_modified_at`.

## Metadata decisions

- `citation_doi` and every DOI button use the **concept** DOI. It always
  resolves to the latest version and it is the DOI the IRIS Sapienza records
  carry, so the Zenodo, IRIS and site representations share one identifier.
  The version DOI of the hosted PDF is shown on the page and in the version
  table.
- `citation_publication_date` is the Zenodo publication date of the hosted
  version. `citation_online_date` is its Zenodo deposit date. The first
  public version's date is shown on the page.
- No `citation_journal_title`, `citation_conference_title` or
  `citation_technical_report_institution`: none of these works has a
  verified venue or issuing institution. The validator fails if one appears.
- Every page is self-canonical (jekyll-seo-tag). It is not canonicalised to
  Zenodo: the page must stay eligible for Google Search in its own right,
  and the DOI relation is carried by `citation_doi`, the JSON-LD `sameAs`
  and the visible links.
- The abstract is the Zenodo description, unchanged. HTML is reduced to a
  small whitelist; plain text is split into paragraphs. It is visible in the
  initial HTML and not inside `<details>`.

## Monitoring (repeat after the crawler has had time, about 2 to 6 weeks)

1. `python scripts/validate_papers.py --live`: everything deployed and compliant.
2. Search Console -> Pages / URL inspection for `/research/papers/<slug>/`:
   Google Search indexing (`GOOGLE_SEARCH_INDEXED`). This is **not** evidence
   of Scholar inclusion.
3. In a normal browser, search Google Scholar for the exact title in quotes.
   If the result lists `l3ragio.github.io` among its versions ("All N
   versions"), record `SCHOLAR_INDEXED` and `SCHOLAR_GITHUB_VERSION_RECOGNIZED`
   in `SCHOLAR_RECONCILIATION.md`. Do not script Scholar searches: Scholar
   serves a bot-verification challenge to automated requests.
4. In the Scholar profile, add newly indexed works from "Add articles"
   instead of creating manual entries (see `SCHOLAR_RECONCILIATION.md`).

## Search Console (API)

`scripts/gsc_client.py` reads Search Console through the official API for the
property `https://l3ragio.github.io/` only (allowlist). It needs the OAuth
client and token in `%USERPROFILE%\.secrets\gsc` (outside the repository;
the token is encrypted with Windows DPAPI) and its own environment
(`scripts/requirements-gsc.txt`).

```bash
PY=C:/Users/Davide/.venvs/l3ragio-gsc/Scripts/python.exe
$PY scripts/gsc_client.py doctor                 # libraries, client file, token refresh, property access
$PY scripts/gsc_client.py audit --all --write    # read-only; updates gsc_status.json and GSC_STATUS.md
python3 scripts/indexing_report.py --write       # picks up the Google Search state from gsc_status.json
$PY scripts/gsc_client.py auth login --login-hint <owner account>   # when the token is rejected
```

The OAuth app is in Testing status, so Google expires its refresh token after
7 days; `doctor` then reports `invalid_grant` and `auth login` (one browser
consent) restores access. `auth logout` deletes the local token; the grant is
revoked at https://myaccount.google.com/permissions. The only write operation
is `sitemaps submit --confirm`. The API has no live URL test and no
"Request indexing": those stay in the Search Console UI. Search Console covers
Google Search only, never Google Scholar.

Each audit also inspects the navigation pages (`/`, `/research/`,
`/research/papers/`) and the `sitemap.xml` URL itself (whether Googlebot
could fetch it, which the Sitemaps report does not say), and compares itself
with the committed
`gsc_status.json`: the "Changes since the previous audit" section of
`GSC_STATUS.md` lists every field that moved (sitemap `lastSubmitted`,
`lastDownloaded`, `isPending`, errors, warnings, contents; per URL state,
coverage, last crawl, canonical, fetch and robots state). When nothing Google
or the live site answered has changed, `--write` leaves both files untouched,
so an unchanged answer never becomes a commit or a redeploy (commits on
`main`, `docs/` included, trigger the Pages build). Timestamps, the requested
date interval and the per-request `inspectionResultLink` id are not
observations. The raw output of every run stays in `.secrets\gsc\raw\`.
"Technical errors reported" separates real errors (fetch, robots, sitemap
errors, live-site failures) from URLs Google has simply not reached yet.

## Search Console chronology (hand-written; `GSC_STATUS.md` is generated)

Sanitized: no query strings, no account data. Raw API output stays in
`.secrets\gsc\raw\`. Every entry is Google Search only; Google Scholar has
no API and stays UNKNOWN for all 15 papers.

- 2026-11-21: property verified; sitemap submitted 13:59 UTC; Googlebot
  fetched `/sitemap.xml` 14:04 UTC (URL Inspection: "Submitted and indexed").
  Homepage indexed (crawl 13:59 UTC). No other crawl recorded since.
- 2026-11-22/23: two resubmissions and one duplicate `/sitemap` registration
  removed; Sitemaps report stays pending (`isPending`, no `lastDownloaded`,
  0 errors, 0 warnings).
- 2026-11-24: PR #4 merged (crawl-path regression checks). Content unchanged.
  Audit: no change in any field.
- 2026-11-26 - Google Search Console first-impressions notification (type
  WNC-756200, subject "Monitor traffic from Google Search to
  https://l3ragio.github.io/"); Google reports collecting search impression
  data for the property from 2026-11-24. It is property-level only and
  identifies no URL. Audit 2026-11-26 09:24 UTC:
  - Search Analytics (type web, 2026-10-29 to 2026-11-25; the API holds no
    earlier or later rows): finalized data 2 impressions, 0 clicks: the
    homepage on 2026-11-20 (1, position 10, one query containing the author's
    surname) and `/sitemap.xml` on 2026-11-24 (1, position 4). Preliminary
    data adds 2 homepage impressions on 2026-11-25 (anonymised queries; may be
    revised). So the first API impression predates the notification's
    2026-11-24 start by four days; both are recorded, not reconciled.
  - No page under `/research/papers/`, `/research/`, no blog post and no PDF
    has a row. Rows are partial by design (anonymised and low-volume queries
    are withheld), so a missing row is not proof of zero impressions.
  - URL Inspection: all 15 paper pages, `/research/`, `/research/papers/`,
    the closure blog post and the closure v2 PDF URL are "URL is unknown to
    Google" (no change from 2026-11-22/24). Only `/` and `/sitemap.xml` are
    indexed (crawls of 2026-11-21).
  - Sitemap: still pending, `lastSubmitted` 2026-11-23 13:04 UTC, no
    `lastDownloaded`, 0 errors, 0 warnings; no resubmission.
  - Diagnosis: normal slow discovery of a new property plus a sitemap
    processing delay. No fetch, robots, sitemap or live-site error; no
    demonstrated technical defect. The impressions concern the homepage and
    the sitemap file, not scholarly pages, and are not evidence that any
    paper is indexed.
- 2026-11-29 - Author reports that Search Console shows `/research/papers/`
  as indexed and that `/sitemap.xml` was resubmitted that day. Token had
  expired and was renewed; audit 19:00 UTC, read-only, no resubmission, no
  site change by the audit. (A blog post was deployed the same day at 18:25
  UTC, separately.)
  - `/research/papers/`: indexed, "Submitted and indexed", last crawl
    2026-11-29 19:01:48 UTC, declared and Google canonical both self, fetch
    successful, crawled as mobile. The API returns no `sitemap` and no
    `referringUrls` for it.
  - Paper pages: 1 of 15 discovered, crawled and indexed:
    `mck-region-transitions` (last crawl 2026-11-26 10:37:42 UTC, canonical
    self, no `sitemap`/`referringUrls`; the crawl predates the metadata
    deploy of 11:46 UTC that day). The other 14 are "unknown to Google".
  - PDFs: all 15 inspected, all "unknown to Google" (first full PDF run).
  - `/research/` unknown to Google; the new post and two earlier posts too.
  - `/sitemap.xml`: crawled again 2026-11-26 10:36:32 UTC (URL Inspection),
    about 70 s before the one paper page. Sequence only, not proof of how the
    page was discovered. Sitemaps report still pending (`lastSubmitted`
    2026-11-29 18:55 UTC, no `lastDownloaded`, 0 errors, 0 warnings).
  - Search Analytics (web, all): first rows for scientific pages.
    `/research/papers/`: 2 impressions on 11-26 (position 71.5), 2 on 11-27
    (18.5), two distinct queries. `mck-region-transitions`: 1 on 11-26
    (position 6), 1 on 11-27 (8), queries anonymised. 0 clicks. Property
    total: 14 impressions (12 finalized), was 4. These impressions show both
    pages were in Search before the 11-29 resubmission.
  - Live check: sitemap has 108 URLs, all 15 paper pages and no PDF; each
    paper page is linked from `/research/papers/`, 2 HTML steps from `/`,
    and links its PDF.
  - Google Scholar: UNKNOWN for all 15 (not queried).
- 2026-12-01 - 16 papers. Full readiness audit and matrix:
  `SCHOLAR_READINESS.md`. Sitemap submitted once (15:03:59 UTC) because the
  16th page was added after the previous submission; report still pending, 0
  errors, 0 warnings.
  - Paper pages: `mck-region-transitions` indexed;
    `understanding-versus-complexity` "Crawled - currently not indexed" (crawl
    15:02:41 UTC, before the submission); 14 unknown. All 16 PDFs unknown.
    `/research/papers/` indexed, `/research/` unknown.
  - Search Analytics: 21 impressions property-wide (18 final), 0 clicks.
  - Google Scholar: profile read once, unchanged (5 of 16 papers). No title
    search: `robots.txt` disallows `/scholar`.
- 2026-12-01, later - PR #17 merged and deployed: paper page for Verification
  Policies (17 works), PDF-check gate in CI, HTML syntax fixes, home category
  filter repaired. Sitemap submitted once more (15:40:53 UTC, 110 URLs);
  report still pending, 0 errors. The new page is "unknown to Google"; other
  states unchanged; all 17 PDFs unknown. No indexing request was made (no
  authenticated browser).
