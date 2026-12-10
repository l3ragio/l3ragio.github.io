# Google Scholar readiness and indexing operations

For current results, see the [10 December publication reconciliation](PUBLICATION_RECONCILIATION_2026-12-10.md) and [Search Console checklist](GSC_INDEXING_CHECKLIST.md).

Audit of 2026-12-01, repository `main` at f3ddfc1 (live site, after PR #17).
It covers the 17 paper pages. Google Search facts come from the Search Console API. Google
Scholar has no API: nothing here claims that any copy hosted on this site is
indexed by Scholar.

## Summary

- 17 of 17 pages and PDFs pass the mandatory checks: HTTP 200 without
  redirect, `application/pdf`, no noindex or X-Robots-Tag, self-canonical,
  one `citation_title`, one `citation_author` per Zenodo creator in order,
  `citation_publication_date`, `citation_pdf_url` in the page's directory,
  PDF byte-identical to Zenodo, under 5 MB, text layer, title and authors on
  page 1, references section, page in the sitemap and linked from the index.
- Open problem: the abstract shown on a page is the Zenodo description, and
  for three works it is not the abstract printed in the PDF. One of them
  describes content the PDF does not contain.
- Google Search: 1 indexed, 1 crawled and not indexed, 15 unknown. PDFs: 17 of 17 unknown.

## What Google Scholar requires

| Level | Items |
|---|---|
| Required by the guidelines | one URL per paper; abstract or full text visible without sign-in or scripts; HTML or searchable PDF; at most 5 MB per file; robots access to articles and browse pages; if meta tags are used: `citation_title`, at least one `citation_author`, `citation_publication_date`; `citation_pdf_url` pointing into the same directory |
| Recommended | full date as YYYY/MM/DD; meta tags on every version; PDF with large title, authors below it, "References" heading with numbered entries; no Type 3 fonts |
| Optional here | `citation_doi`, `citation_online_date`, JSON-LD, sitemap entries for PDFs |

PDF layout rules matter mainly where a copy carries no meta tags. Source:
<https://scholar.google.com/intl/en/scholar/inclusion.html>. Google's Indexing
API is restricted to job postings and livestreams and is not used.

## Matrix

| Paper | HTML URL | PDF URL | Concept DOI | Scholar metadata | PDF compliance | Crawl access | Sitemap | GSC submission | Google Search | Google Scholar | Verdict and open points |
|---|---|---|---|---|---|---|---|---|---|---|---|
| The Intersection Algebra of Safety, Cosafety, Liveness, and Coliveness over Linear Temporal Logic | [page](https://l3ragio.github.io/research/papers/intersection-algebra-ltl/) | [pdf](https://l3ragio.github.io/research/papers/intersection-algebra-ltl/paper.pdf) | 10.5281/zenodo.20155195 | pass; abstract: full PDF abstract + notes | pass | pass | yes | in sitemap sent 12-01 | unknown to Google | profile entry; our copy UNKNOWN | ready |
| Touch and Crossing: Dual Primitive Modalities of Threshold Monitors | [page](https://l3ragio.github.io/research/papers/touch-and-crossing/) | [pdf](https://l3ragio.github.io/research/papers/touch-and-crossing/paper.pdf) | 10.5281/zenodo.21078483 | pass; abstract: full PDF abstract + notes | pass | pass | yes | in sitemap sent 12-01 | unknown to Google | profile entry; our copy UNKNOWN | ready; Type 3 fonts |
| Observation-Relative Monitorability of Bounded Temporal Implication | [page](https://l3ragio.github.io/research/papers/observation-relative-monitorability/) | [pdf](https://l3ragio.github.io/research/papers/observation-relative-monitorability/paper.pdf) | 10.5281/zenodo.21700205 | pass; abstract: condensed + notes | pass | pass | yes | in sitemap sent 12-01 | unknown to Google | profile entry; our copy UNKNOWN | ready; alpha-style reference labels |
| Controlling the Observation Class of a Runtime Monitor: Selection, Self-Tuning, and Physical Grounding | [page](https://l3ragio.github.io/research/papers/observation-class-control/) | [pdf](https://l3ragio.github.io/research/papers/observation-class-control/paper.pdf) | 10.5281/zenodo.21700302 | pass; abstract: DIFFERENT TEXT | pass | pass | yes | in sitemap sent 12-01 | unknown to Google | profile entry; our copy UNKNOWN | ready, abstract to align; page abstract is not the PDF abstract (fix on Zenodo) |
| Meaning, Opacity, and Function: An Observer-Relative Classification of Artifacts | [page](https://l3ragio.github.io/research/papers/meaning-opacity-function/) | [pdf](https://l3ragio.github.io/research/papers/meaning-opacity-function/paper.pdf) | 10.5281/zenodo.21772772 | pass; abstract: full PDF abstract + notes | pass | pass | yes | in sitemap sent 12-01 | unknown to Google | profile entry; our copy UNKNOWN | ready; Type 3 fonts; alpha-style reference labels |
| MCK Region Transitions: Restricted Realization Mechanisms and Their Limits | [page](https://l3ragio.github.io/research/papers/mck-region-transitions/) | [pdf](https://l3ragio.github.io/research/papers/mck-region-transitions/paper.pdf) | 10.5281/zenodo.22017442 | pass; abstract: full PDF abstract + notes | pass | pass | yes | in sitemap sent 12-01 | indexed (crawl 2026-11-26) | not in profile; UNKNOWN | ready; PDF prints 30 Sep 2026, metadata 29 Sep (Zenodo date) |
| Refinement-Based Confirmation of Liveness Properties from Monitor Verdict Traces: A Hensel-Newton Approach | [page](https://l3ragio.github.io/research/papers/refinement-confirmation-liveness/) | [pdf](https://l3ragio.github.io/research/papers/refinement-confirmation-liveness/paper.pdf) | 10.5281/zenodo.22028018 | pass; abstract: full PDF abstract + notes | pass | pass | yes | in sitemap sent 12-01 | unknown to Google | not in profile; UNKNOWN | ready; PDF author field also holds affiliation and email |
| Recognising Before Reacting: Temporal Signatures of Transactional Games | [page](https://l3ragio.github.io/research/papers/transactional-games-temporal-signatures/) | [pdf](https://l3ragio.github.io/research/papers/transactional-games-temporal-signatures/paper.pdf) | 10.5281/zenodo.22050700 | pass; abstract: CONFLICT | pass | pass | yes | in sitemap sent 12-01 | unknown to Google | not in profile; UNKNOWN | **HOLD: abstract conflict**; page abstract is not the PDF abstract (fix on Zenodo); LaTeX labels visible in abstract; alpha-style reference labels |
| When Can an Agent Attribute Properties to Itself? A Cognitive Algebra for Identity, Integrity, and Freedom | [page](https://l3ragio.github.io/research/papers/agent-self-attribution/) | [pdf](https://l3ragio.github.io/research/papers/agent-self-attribution/paper.pdf) | 10.5281/zenodo.22050703 | pass; abstract: reworded + notes | pass | pass | yes | in sitemap sent 12-01 | unknown to Google | not in profile; UNKNOWN | ready |
| A Typed Agent Action Framework with Prefix-Verdict Semantics | [page](https://l3ragio.github.io/research/papers/typed-agent-action-framework/) | [pdf](https://l3ragio.github.io/research/papers/typed-agent-action-framework/paper.pdf) | 10.5281/zenodo.22050705 | pass; abstract: DIFFERENT TEXT | pass | pass | yes | in sitemap sent 12-01 | unknown to Google | not in profile; UNKNOWN | ready, abstract to align; page abstract is not the PDF abstract (fix on Zenodo); PDF prints "Version 1, 2026-08-21", hosted record dated 29 Sep; PDF title/author fields empty |
| Intentional Semantic Geometry: Statements as Grammar-Mediated References into Determinable Spectra | [page](https://l3ragio.github.io/research/papers/intentional-semantic-geometry/) | [pdf](https://l3ragio.github.io/research/papers/intentional-semantic-geometry/paper.pdf) | 10.5281/zenodo.22062804 | pass; abstract: full PDF abstract + notes | pass | pass | yes | in sitemap sent 12-01 | unknown to Google | not in profile; UNKNOWN | ready; alpha-style reference labels |
| One Number Per Cell: A Separating-Family Encoding of Superimposed Discrete Curves | [page](https://l3ragio.github.io/research/papers/one-number-per-cell/) | [pdf](https://l3ragio.github.io/research/papers/one-number-per-cell/paper.pdf) | 10.5281/zenodo.21270849 | pass; abstract: full PDF abstract + notes | pass | pass | yes | in sitemap sent 12-01 | unknown to Google | not in profile; UNKNOWN | ready; Type 3 font; alpha-style reference labels |
| Autoimmune Rationalization: A Protective-Systems Analogy and a Formal Mechanism for Self-Defeating Epistemic Protection | [page](https://l3ragio.github.io/research/papers/autoimmune-rationalization/) | [pdf](https://l3ragio.github.io/research/papers/autoimmune-rationalization/paper.pdf) | 10.5281/zenodo.24039575 | pass; abstract: full PDF abstract + notes | pass | pass | yes | in sitemap sent 12-01 | unknown to Google | not in profile; UNKNOWN | ready; alpha-style reference labels |
| On the Closure of Causal Antecedents | [page](https://l3ragio.github.io/research/papers/closure-of-causal-antecedents/) | [pdf](https://l3ragio.github.io/research/papers/closure-of-causal-antecedents/paper.pdf) | 10.5281/zenodo.24217158 | pass; abstract: full PDF abstract + notes | pass | pass | yes | in sitemap sent 12-01 | unknown to Google | not in profile; UNKNOWN | ready |
| Synthesizing Antecedent and Defeater Structure in Exact Neural Causal Laws by Direct Editing and Training | [page](https://l3ragio.github.io/research/papers/neural-causal-law-synthesis/) | [pdf](https://l3ragio.github.io/research/papers/neural-causal-law-synthesis/paper.pdf) | 10.5281/zenodo.24167399 | pass; abstract: same | pass | pass | yes | in sitemap sent 12-01 | unknown to Google | not in profile; UNKNOWN | ready; PDF title/author fields empty |
| Understanding versus Complexity: On the Disappearance, Inversion and Reconstitution of Computational Frontiers | [page](https://l3ragio.github.io/research/papers/understanding-versus-complexity/) | [pdf](https://l3ragio.github.io/research/papers/understanding-versus-complexity/paper.pdf) | 10.5281/zenodo.24661640 | pass; abstract: full PDF abstract + notes | pass | pass | yes | in sitemap sent 12-01 | crawled 2026-12-01, not indexed | not in profile; UNKNOWN | ready |
| Verification Policies under Semantic Decoding in MCK | [page](https://l3ragio.github.io/research/papers/verification-policies-semantic-decoding/) | [pdf](https://l3ragio.github.io/research/papers/verification-policies-semantic-decoding/paper.pdf) | 10.5281/zenodo.24470586 | pass; abstract: full PDF abstract + notes | pass | pass | yes | in sitemap sent 12-01 | unknown to Google | not in profile; UNKNOWN | ready |

Not covered by a paper page:

- **Doctoral thesis** (`/research/thesis/`): dissertation tags pass the
  validator; no PDF is hosted (the open IRIS file is over 5 MB). Unknown to
  Google Search. The thesis is already a Scholar profile entry.
- **Technical supplement of Verification Policies** (concept 24470588): a
  software record, listed as excluded in `paper_sources.yml`.

## Metadata conflicts (author action)

The page abstract is copied from the Zenodo description by design. Editing the
description on Zenodo needs no new version; then run the sync.

1. **Recognising Before Reacting** (record 22050701). The description speaks of
   "one contemporary corpus scenario" and "a catalogue of eight agent-property
   temporal formulae". The 39-page PDF contains none of "contemporary",
   "eight" or "formulae" and says "one project-derived variant". The
   description also shows LaTeX labels (`prop:under`, `thm:t2`, ...).
2. **Typed Agent Action Framework** (record 23041634). A different summary
   from the PDF abstract, with LaTeX labels (`prop:reentry`,
   `sec:temporal-typing`). The PDF still prints "Version 1, 2026-08-21".
3. **Controlling the Observation Class** (record 23041626). An editorial
   summary, consistent in substance, not the paper's abstract.

## Search Console actions on 2026-12-01

| Action | Response |
|---|---|
| `properties` | `https://l3ragio.github.io/`, siteOwner |
| sitemap status before | lastSubmitted 2026-11-29T18:55:49Z, pending, 0 errors, 0 warnings |
| sitemap submitted once (the 16th page was added after the previous submission) | accepted, lastSubmitted 2026-12-01T15:03:59Z |
| sitemap submitted once more after the PR #17 deploy (new paper page, 110 URLs) | accepted, lastSubmitted 2026-12-01T15:40:53Z |
| sitemap status after | pending, no lastDownloaded, 0 errors, 0 warnings |
| URL Inspection: 17 pages, 17 PDFs, `/`, `/research/`, `/research/papers/`, `sitemap.xml`, thesis, 3 posts | results above; `/` and `/research/papers/` indexed, `/research/` unknown |
| Search performance | 21 impressions property-wide (18 final), 0 clicks; two paper URLs with data (index and MCK Region Transitions) |

*Understanding versus Complexity* was crawled at 15:02:41Z, 77 seconds before
this submission, so the submission did not cause that crawl. "Crawled -
currently not indexed" two days after publication is not a defect by itself.

PDFs are deliberately not in the sitemap: they are reached through
`citation_pdf_url` and plain links, and are not landing pages.

## Manual steps

### Request indexing (Search Console web interface; the API cannot do it)

No authenticated browser was available to the audit, so no request was made.

1. Open <https://search.google.com/search-console> and select
   `https://l3ragio.github.io/`.
2. Paste one URL in the top inspection bar, run **Test live URL**, then
   **Request indexing**.
3. The daily quota is small: stop when the interface says so and continue the
   next day. Request each URL once.

- [ ] https://l3ragio.github.io/research/papers/neural-causal-law-synthesis/
- [ ] https://l3ragio.github.io/research/
- [ ] https://l3ragio.github.io/research/papers/intersection-algebra-ltl/
- [ ] https://l3ragio.github.io/research/papers/touch-and-crossing/
- [ ] https://l3ragio.github.io/research/papers/observation-relative-monitorability/
- [ ] https://l3ragio.github.io/research/papers/observation-class-control/
- [ ] https://l3ragio.github.io/research/papers/meaning-opacity-function/
- [ ] https://l3ragio.github.io/research/papers/refinement-confirmation-liveness/
- [ ] https://l3ragio.github.io/research/papers/transactional-games-temporal-signatures/
- [ ] https://l3ragio.github.io/research/papers/agent-self-attribution/
- [ ] https://l3ragio.github.io/research/papers/typed-agent-action-framework/
- [ ] https://l3ragio.github.io/research/papers/intentional-semantic-geometry/
- [ ] https://l3ragio.github.io/research/papers/one-number-per-cell/
- [ ] https://l3ragio.github.io/research/papers/autoimmune-rationalization/
- [ ] https://l3ragio.github.io/research/papers/closure-of-causal-antecedents/
- [ ] https://l3ragio.github.io/research/papers/understanding-versus-complexity/
- [ ] https://l3ragio.github.io/research/papers/verification-policies-semantic-decoding/

### Google Scholar check (by hand; its robots.txt disallows automated searches)

Profile read on 2026-12-01: 10 entries, unchanged, 5 of the 17 papers, no
homepage link. Open each exact-title search in a normal browser:

- [ ] [The Intersection Algebra of Safety, Cosafety, Liveness, and Coliveness over Linear Temporal Logic](https://scholar.google.com/scholar?q=%22The%20Intersection%20Algebra%20of%20Safety%2C%20Cosafety%2C%20Liveness%2C%20and%20Coliveness%20over%20Linear%20Temporal%20Logic%22)
- [ ] [Touch and Crossing: Dual Primitive Modalities of Threshold Monitors](https://scholar.google.com/scholar?q=%22Touch%20and%20Crossing%3A%20Dual%20Primitive%20Modalities%20of%20Threshold%20Monitors%22)
- [ ] [Observation-Relative Monitorability of Bounded Temporal Implication](https://scholar.google.com/scholar?q=%22Observation-Relative%20Monitorability%20of%20Bounded%20Temporal%20Implication%22)
- [ ] [Controlling the Observation Class of a Runtime Monitor: Selection, Self-Tuning, and Physical Grounding](https://scholar.google.com/scholar?q=%22Controlling%20the%20Observation%20Class%20of%20a%20Runtime%20Monitor%3A%20Selection%2C%20Self-Tuning%2C%20and%20Physical%20Grounding%22)
- [ ] [Meaning, Opacity, and Function: An Observer-Relative Classification of Artifacts](https://scholar.google.com/scholar?q=%22Meaning%2C%20Opacity%2C%20and%20Function%3A%20An%20Observer-Relative%20Classification%20of%20Artifacts%22)
- [ ] [MCK Region Transitions: Restricted Realization Mechanisms and Their Limits](https://scholar.google.com/scholar?q=%22MCK%20Region%20Transitions%3A%20Restricted%20Realization%20Mechanisms%20and%20Their%20Limits%22)
- [ ] [Refinement-Based Confirmation of Liveness Properties from Monitor Verdict Traces: A Hensel-Newton Approach](https://scholar.google.com/scholar?q=%22Refinement-Based%20Confirmation%20of%20Liveness%20Properties%20from%20Monitor%20Verdict%20Traces%3A%20A%20Hensel-Newton%20Approach%22)
- [ ] [Recognising Before Reacting: Temporal Signatures of Transactional Games](https://scholar.google.com/scholar?q=%22Recognising%20Before%20Reacting%3A%20Temporal%20Signatures%20of%20Transactional%20Games%22)
- [ ] [When Can an Agent Attribute Properties to Itself? A Cognitive Algebra for Identity, Integrity, and Freedom](https://scholar.google.com/scholar?q=%22When%20Can%20an%20Agent%20Attribute%20Properties%20to%20Itself%3F%20A%20Cognitive%20Algebra%20for%20Identity%2C%20Integrity%2C%20and%20Freedom%22)
- [ ] [A Typed Agent Action Framework with Prefix-Verdict Semantics](https://scholar.google.com/scholar?q=%22A%20Typed%20Agent%20Action%20Framework%20with%20Prefix-Verdict%20Semantics%22)
- [ ] [Intentional Semantic Geometry: Statements as Grammar-Mediated References into Determinable Spectra](https://scholar.google.com/scholar?q=%22Intentional%20Semantic%20Geometry%3A%20Statements%20as%20Grammar-Mediated%20References%20into%20Determinable%20Spectra%22)
- [ ] [One Number Per Cell: A Separating-Family Encoding of Superimposed Discrete Curves](https://scholar.google.com/scholar?q=%22One%20Number%20Per%20Cell%3A%20A%20Separating-Family%20Encoding%20of%20Superimposed%20Discrete%20Curves%22)
- [ ] [Autoimmune Rationalization: A Protective-Systems Analogy and a Formal Mechanism for Self-Defeating Epistemic Protection](https://scholar.google.com/scholar?q=%22Autoimmune%20Rationalization%3A%20A%20Protective-Systems%20Analogy%20and%20a%20Formal%20Mechanism%20for%20Self-Defeating%20Epistemic%20Protection%22)
- [ ] [On the Closure of Causal Antecedents](https://scholar.google.com/scholar?q=%22On%20the%20Closure%20of%20Causal%20Antecedents%22)
- [ ] [Synthesizing Antecedent and Defeater Structure in Exact Neural Causal Laws by Direct Editing and Training](https://scholar.google.com/scholar?q=%22Synthesizing%20Antecedent%20and%20Defeater%20Structure%20in%20Exact%20Neural%20Causal%20Laws%20by%20Direct%20Editing%20and%20Training%22)
- [ ] [Understanding versus Complexity: On the Disappearance, Inversion and Reconstitution of Computational Frontiers](https://scholar.google.com/scholar?q=%22Understanding%20versus%20Complexity%3A%20On%20the%20Disappearance%2C%20Inversion%20and%20Reconstitution%20of%20Computational%20Frontiers%22)
- [ ] [Verification Policies under Semantic Decoding in MCK](https://scholar.google.com/scholar?q=%22Verification%20Policies%20under%20Semantic%20Decoding%20in%20MCK%22)

For each result record: found or not; whether title and authors are correct;
whether "All N versions" includes `l3ragio.github.io`, Zenodo or IRIS. If a
title search finds nothing, try `author:"Bragetti"` with a distinctive phrase.
Do not add manual profile entries for works Scholar has already indexed: use
"Add articles". Setting the profile homepage to
`https://l3ragio.github.io/research/papers/` is still open.

New papers usually take several weeks to appear; changes to indexed records
take 6 to 9 months. Next check: Search Console about 2026-12-05 (the OAuth
token expires about 2026-12-06), Scholar about 2026-12-12.

## Releasing a future paper

1. Before publishing on Zenodo: paste the PDF's abstract as the description,
   with no LaTeX labels; print on page 1 the date of that version; set the PDF
   title and author fields; keep the file under 5 MB; end with "References".
2. Follow `README.md`, "Publishing a new Zenodo paper", running the sync where
   PyMuPDF is installed. CI now fails if the PDF checks were not recorded or
   did not pass.
3. After the deploy: `validate_papers.py --live`; submit the sitemap once
   (`gsc_client.py sitemaps submit --confirm`) only if it changed; request
   indexing once for the new page.
4. The list of URLs to inspect is `zenodo_inventory.json`, which
   `gsc_client.py` reads. CI needs no Google credentials.

## Site observations outside Scholar (not changed)

- HTML (W3C Nu checker 26.11.28, all 111 built pages): PR #17 took the
  errors from 525 to 45. The rest are in Medium-synced posts (code tables with
  line numbers, skipped heading levels), which are not edited by hand.
- PR #17 also repaired the home category filter, which showed one broken
  button instead of one per category.
