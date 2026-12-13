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
| `_data/paper_abstracts.json` | verified PDF abstracts, keyed by slug and pinned to the exact Zenodo version record | hand |
| `scripts/sync_zenodo_papers.py` | Zenodo API -> `_papers/*.md` + PDFs + inventory | - |
| `_papers/<slug>.md` | generated front matter (title, authors, dates, DOIs, abstract, versions, BibTeX, PDF hash) | **never by hand** |
| `research/papers/<slug>/paper.pdf` | byte-identical copy of the Zenodo PDF | sync only |
| `_layouts/paper.html` | the landing page | hand |
| `_includes/paper-meta.html` | `citation_*` tags + ScholarlyArticle JSON-LD (paper pages only) | hand |
| `research/papers.md` | `/research/papers/`, the index of all papers | hand |
| `_data/research_publications.yml` | editorial cards on `/research/` (`paper:` links to a generated page) | hand |
| `docs/papers/zenodo_inventory.json` | machine-readable inventory: works, versions, hashes, PDF checks, exclusions, new records | sync only |
| `scripts/validate_papers.py` | compliance and completeness checks (CI and `--live`) | - |
| `docs/papers/PUBLICATION_RECONCILIATION_2026-12-12.md` | December publication refresh, version reconciliation and indexing checklist | hand |
| `docs/papers/PUBLICATION_RECONCILIATION_2026-12-10.md` | previous Zenodo, alphaXiv, GitHub Pages and Google Scholar reconciliation | hand |
| `docs/papers/SCHOLAR_RECONCILIATION.md` | historical Zenodo, IRIS and Scholar mapping and the profile to-do list | hand |
| `docs/papers/GSC_INDEXING_CHECKLIST.md` | live Search Console baseline and post-deployment URL shortlist | hand |

## Updating an existing paper

Run the same paginated author and ORCID discovery. Compare by concept DOI, then verify the latest public record, exact creator order, dates, author abstract and PDF checksum. Preserve the canonical HTML and PDF paths. Recheck a record-pinned abstract even when the words match. A release can carry a correction to authorship, and a withdrawn edition should not be advertised as available. An alphaXiv discussion link can point to an older copy, so compare PDF checksums before describing it as the current edition. See the [13 December reconciliation](PUBLICATION_RECONCILIATION_2026-12-13.md).

Keep internal manuscript drafts and change proposals outside the public repository. Jekyll exclusions control the generated site. The source of a public GitHub repository remains visible.

## Publishing a new Zenodo paper

1. Release the approved paper on Zenodo as open access under CC BY 4.0. Use
   its complete author-written abstract in the description. Verify the title,
   ordered authors, publication date, version and public PDF against the record.
   See [Google Scholar's inclusion guidelines](https://scholar.google.com/intl/en/scholar/inclusion.html).
2. Run the sync in report mode. It queries the public Zenodo API by ORCID
   and exact creator name, follows every page with all versions enabled, and
   groups records by concept ID. Review each `NEW` concept against the manifest,
   deployed URLs, and earlier inventory. Check the creator entries, concept and
   version DOIs, and the main PDF against the record's checksum before approving
   a stable slug. A later edition of a known concept uses the existing slug.
   Keep the dated reconciliation with the release. [Zenodo Records API](https://developers.zenodo.org/#records)

   ```bash
   python scripts/sync_zenodo_papers.py --check
   ```

3. Add the Zenodo **concept record ID** to `_data/paper_sources.yml` with a
   permanent kebab-case `slug` and `bibtex_key`. The sync reads the concept and
   version DOIs from Zenodo. Use `record` to pin a confirmed version when
   needed. If a record carries both a paper and a supplement, set `pdf_file`
   to the exact manuscript filename. Set `alphaxiv` to the verified paper
   permalink when available. Check the title, ordered authors and manuscript
   version against the linked record before adding it.
4. Run the sync with PyYAML and PyMuPDF installed. It resolves the approved
   public record, verifies the PDF against Zenodo's MD5, records its SHA-256,
   checks the PDF's size, text layer, title words and author surnames on page 1,
   and references section. It then writes the landing page and inventory.

   ```bash
   python scripts/sync_zenodo_papers.py
   ```

   Resolve each `PROBLEM:` before opening the PR. Verify that every change to
   an existing page is supported by a public record. Compare title, author order,
   citation dates and PDF hashes to the previous inventory. Compare the complete
   abstract with the PDF or the matching archived source, including equations.
   When the Zenodo description also includes release notes, use a record-pinned
   abstract override so the landing page shows the paper's abstract on its own.
5. A generated paper automatically appears in `/research/papers/` and the
   sitemap. Add an editorial card to `_data/research_publications.yml` with
   `paper: <slug>` when the paper belongs in a featured research line.
6. Build and validate with Ruby and Bundler (available in WSL on this machine).

   ```bash
   ruby scripts/apply_post_overrides.rb
   JEKYLL_ENV=production bundle exec jekyll build -d ~/l3build
   bundle exec htmlproofer ~/l3build --disable-external --no-enforce-https --ignore-empty-alt
   python3 scripts/validate_papers.py --site ~/l3build
   ```

7. Push a branch and open a PR against `main`. Review the diff and wait for
   **Validate pull request** to pass. Merging triggers **Build and Deploy**,
   which runs the build and site checks again, publishes to `gh-pages`, and
   triggers the Pages deployment. Check both workflow results before treating
   the change as live.
8. Validate the public result with `python scripts/validate_papers.py --live`.
   Verify the exact canonical HTML and PDF URLs, both catalogue links, and
   sitemap membership. Check the existing Search Console sitemap first and
   submit it once if the canonical URL set changed materially. Inspect each new
   HTML URL and use the signed-in Search Console UI for live tests and individual
   indexing requests. Log the actual confirmations, or leave copy-ready URLs
   and the reason a step remains pending. Record Scholar observations separately
   from Google Search coverage. [Search Console checklist](GSC_INDEXING_CHECKLIST.md)

For an approved Zenodo version of an existing paper, review any pinned `record`
and repeat the sync, PR and live validation on the existing slug. The sync
updates the PDF, version table and `last_modified_at` after version verification.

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

- Highwire `citation_doi` and the JSON-LD identifier ordinarily keep the
  established **concept** DOI. The visible citation and BibTeX use the
  **version** DOI for the hosted PDF. Both identifiers appear on the page.
- If Zenodo lists a concept DOI that has yet to resolve, keep its concept
  identity in `_data/paper_sources.yml` and set `concept_doi_pending: true`
  after checking the resolver and registry. The Highwire and JSON-LD fields
  then use the verified version DOI. Dynamic Profiles is the current case.
  The resolver and DataCite both returned HTTP 404 for `10.5281/zenodo.24726424`
  on 10 December 2026. Its hosted version `10.5281/zenodo.24726425` resolved
  successfully. Recheck the concept DOI before clearing the flag, then rerun
  the sync and validator. [DataCite version record](https://api.datacite.org/dois/10.5281/zenodo.24726425)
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
- The author-written abstract is visible in the initial HTML. Before release,
  compare the Zenodo description with the selected PDF, including mathematical
  notation. If the Zenodo description differs, add a verified transcription
  to `_data/paper_abstracts.json`, keyed by slug, with the Zenodo version
  `record`, one-based `pdf_page` and `abstract_html`. Keep the author wording
  and notation, using normal paragraphs, emphasis, subscripts and superscripts.
  The sync checks the version association and filters the HTML. The validator
  compares the rendered abstract to the recorded transcription. Reverify the entry on a new
  version, or remove it once the corresponding Zenodo record carries the
  complete PDF abstract.

## Monitoring (repeat after the crawler has had time, about 2 to 6 weeks)

1. `python scripts/validate_papers.py --live`: everything deployed and compliant.
2. Use Search Console URL inspection for each canonical paper URL to track its
   Google Search state. Record any interface-confirmed indexing request in the
   [Search Console checklist](GSC_INDEXING_CHECKLIST.md).
3. In a normal browser, search Scholar for the exact title in quotes. Check the
   citation title and author order, then inspect **All versions** for the
   GitHub Pages, Zenodo and IRIS copies. Record profile inclusion, Scholar
   discovery, version grouping and citation extraction individually in the
   publication reconciliation. [Google Scholar profile](https://scholar.google.com/citations?user=Fs4CwvwAAAAJ)
4. For a Scholar result missing from the author profile, use **Add articles**
   to select the matching record. Compare related versions before merging
   entries or editing citation fields.

## Search Console (API)

`scripts/gsc_client.py` reads Search Console through the official API for the
property `https://l3ragio.github.io/` only (allowlist). It needs the OAuth
client and token in `%USERPROFILE%\.secrets\gsc` (outside the repository;
the token is encrypted with Windows DPAPI) and its own environment
(`scripts/requirements-gsc.txt`).

```powershell
$gscPython = Join-Path $env:USERPROFILE '.venvs/l3ragio-gsc/Scripts/python.exe'
& $gscPython scripts/gsc_client.py doctor
& $gscPython scripts/gsc_client.py sitemaps status
& $gscPython scripts/gsc_client.py audit --all --write
python scripts/indexing_report.py --write
```

The OAuth app is in Testing status. When the seven-day refresh token expires,
`doctor` reports `invalid_grant`. Run `auth login` with the owner account and
complete browser consent to restore access. `auth logout` removes the local
copy. Revoke the grant in [Google account permissions](https://myaccount.google.com/permissions).

Use `sitemaps status` to check the existing registration and processing state.
The sitemap is generated from the site build. After a meaningful change to
its canonical URL set, validate the deployed XML and submit it once with
`sitemaps submit --confirm` if warranted. Individual URL requests and live tests
are available in the Search Console interface. [Google recrawl documentation](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl)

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

Raw API output stays in `.secrets\gsc\raw\`. This chronology covers Google
Search. See the [publication reconciliation](PUBLICATION_RECONCILIATION_2026-12-10.md)
for current Google Scholar observations.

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
- 2026-12-10: the owner-authorized audit found 8 of 18 paper pages indexed,
  1 in the "Crawled - currently not indexed" state, and 9 unknown. All 18 papers and their
  PDFs were publicly accessible, and all canonical paper pages were listed in
  the valid sitemap. The existing sitemap registration is still pending from
  7 December, with zero reported errors and warnings. See the [current GSC
  checklist](GSC_INDEXING_CHECKLIST.md).
