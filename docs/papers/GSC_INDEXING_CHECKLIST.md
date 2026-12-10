# Search Console indexing checklist

The owner-authorized API audit on 10 December 2026 at 01:19 CET measured the
production site from [PR #19](https://github.com/l3ragio/l3ragio.github.io/pull/19).
Eight of 18 paper pages were indexed with their own canonical URLs. One had
the status "Crawled - currently not indexed" and nine were unknown to Google.
The 1 December audit recorded one indexed paper page, one with that crawl
status, and 15 unknown. Compared with the 7 December snapshot, Agent
Self-Attribution advanced to indexed. Google Search reported all 18 PDF URLs
and the thesis landing page as unknown. These results measure Google Search.
See the [publication reconciliation](PUBLICATION_RECONCILIATION_2026-12-10.md)
for Scholar results and source identity.

## Sitemap registration

The registered [sitemap](https://l3ragio.github.io/sitemap.xml) returned HTTP
200 and valid XML with 111 distinct URLs. It lists every paper landing page
and the thesis. Paper PDFs are linked from the landing pages. Search Console
lists one sitemap registration, last submitted 7 December 2026 at 10:59 CET,
with processing pending, no reported download date, zero errors and zero
warnings. URL Inspection separately reports the XML URL as fetched and
indexed. The last submission already covers the latest published paper.
This audit made no sitemap submission. See the [API audit](GSC_STATUS.md).

## After the updated site is live

Eight landing pages use the full abstracts from their hosted PDFs. Dynamic
Profiles also uses the exact version DOI `10.5281/zenodo.24726425` in Highwire
and JSON-LD while its concept DOI remains unresolved. Start with Dynamic
Profiles and Recognising Before Reacting, then inspect the four other
unindexed papers with abstract updates. Monitor normal recrawls for the two
already indexed papers with abstract updates.

1. Verify the canonical URL, matching PDF and sitemap entry on the public
   site, then open the property in [Google Search Console](https://search.google.com/search-console).
2. Paste a canonical HTML URL from the shortlist below in **URL inspection**.
   Run **Test live URL**. If the live test passes and there is no previous
   request for the updated content, click **Request indexing** once. Owners
   and full users can submit requests through the interface.
3. Record the confirmation and date. If an updated article is already indexed
   and has the expected canonical, allow it to recrawl normally. Follow the
   quota reported by the interface. [Google recrawl documentation](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl)
4. Review the initial result and later crawl and index state separately. The
   URL Inspection API reports what Google Search has indexed. Individual
   indexing requests use the Search Console interface. [Search Console API reference](https://developers.google.com/webmaster-tools/v1/api_reference_index)

- [ ] Inspect and, if justified, request the newest paper at <https://l3ragio.github.io/research/papers/dynamic-profiles-observer-system-interactions/>.
- [ ] Inspect and, if justified, request the abstract correction at <https://l3ragio.github.io/research/papers/transactional-games-temporal-signatures/>.
- [ ] Inspect the other unindexed pages with author-abstract changes in the table after those two. Request each once if justified by its current result.

## Paper URLs and last known state

The **Request confirmed** column refers to individual URL requests. The
API does not report those confirmations, and this read-only audit did not
submit any. **Unverified** allows for earlier manual requests by the owner.
Dates are for the hosted manuscript version. The thesis date is its discussion date.

| Paper | Canonical HTML | PDF | Publication date | Live sitemap | Last known GSC state | Request confirmed | Action after deployment |
|---|---|---|---|---|---|---|---|
| Dynamic Profiles of Observer–System Interactions | [HTML](https://l3ragio.github.io/research/papers/dynamic-profiles-observer-system-interactions/) | [PDF](https://l3ragio.github.io/research/papers/dynamic-profiles-observer-system-interactions/paper.pdf) | 2026-12-01 | Yes | Unknown to Google | Unverified | Priority 1 - newest page, corrected citation DOI and PDF abstract |
| Recognising Before Reacting: Temporal Signatures of Transactional Games | [HTML](https://l3ragio.github.io/research/papers/transactional-games-temporal-signatures/) | [PDF](https://l3ragio.github.io/research/papers/transactional-games-temporal-signatures/paper.pdf) | 2026-08-21 | Yes | Unknown to Google | Unverified | Priority 2 - corrected abstract |
| Observation-Relative Monitorability of Bounded Temporal Implication | [HTML](https://l3ragio.github.io/research/papers/observation-relative-monitorability/) | [PDF](https://l3ragio.github.io/research/papers/observation-relative-monitorability/paper.pdf) | 2026-09-29 | Yes | Unknown to Google | Unverified | Then inspect - full PDF abstract |
| Controlling the Observation Class of a Runtime Monitor: Selection, Self-Tuning, and Physical Grounding | [HTML](https://l3ragio.github.io/research/papers/observation-class-control/) | [PDF](https://l3ragio.github.io/research/papers/observation-class-control/paper.pdf) | 2026-09-29 | Yes | Unknown to Google | Unverified | Then inspect - full PDF abstract |
| One Number Per Cell: A Separating-Family Encoding of Superimposed Discrete Curves | [HTML](https://l3ragio.github.io/research/papers/one-number-per-cell/) | [PDF](https://l3ragio.github.io/research/papers/one-number-per-cell/paper.pdf) | 2026-07-09 | Yes | Unknown to Google | Unverified | Then inspect - corrected abstract text |
| A Typed Agent Action Framework with Prefix-Verdict Semantics | [HTML](https://l3ragio.github.io/research/papers/typed-agent-action-framework/) | [PDF](https://l3ragio.github.io/research/papers/typed-agent-action-framework/paper.pdf) | 2026-09-29 | Yes | Unknown to Google | Unverified | Then inspect - corrected abstract |
| When Can an Agent Attribute Properties to Itself? A Cognitive Algebra for Identity, Integrity, and Freedom | [HTML](https://l3ragio.github.io/research/papers/agent-self-attribution/) | [PDF](https://l3ragio.github.io/research/papers/agent-self-attribution/paper.pdf) | 2026-09-29 | Yes | Indexed (self-canonical) | Unverified | Monitor recrawl of abstract update |
| Intentional Semantic Geometry: Statements as Grammar-Mediated References into Determinable Spectra | [HTML](https://l3ragio.github.io/research/papers/intentional-semantic-geometry/) | [PDF](https://l3ragio.github.io/research/papers/intentional-semantic-geometry/paper.pdf) | 2026-08-23 | Yes | Indexed (self-canonical) | Unverified | Monitor recrawl of abstract notation update |
| Understanding versus Complexity: On the Disappearance, Inversion and Reconstitution of Computational Frontiers | [HTML](https://l3ragio.github.io/research/papers/understanding-versus-complexity/) | [PDF](https://l3ragio.github.io/research/papers/understanding-versus-complexity/paper.pdf) | 2026-11-29 | Yes | Crawled, currently not indexed | Unverified | Monitor - Google has already crawled the page |
| Autoimmune Rationalization: A Protective-Systems Analogy and a Formal Mechanism for Self-Defeating Epistemic Protection | [HTML](https://l3ragio.github.io/research/papers/autoimmune-rationalization/) | [PDF](https://l3ragio.github.io/research/papers/autoimmune-rationalization/paper.pdf) | 2026-11-08 | Yes | Indexed (self-canonical) | Unverified | Monitor - indexed |
| On the Closure of Causal Antecedents | [HTML](https://l3ragio.github.io/research/papers/closure-of-causal-antecedents/) | [PDF](https://l3ragio.github.io/research/papers/closure-of-causal-antecedents/paper.pdf) | 2026-11-25 | Yes | Indexed (self-canonical) | Unverified | Monitor - indexed |
| The Intersection Algebra of Safety, Cosafety, Liveness, and Coliveness over Linear Temporal Logic | [HTML](https://l3ragio.github.io/research/papers/intersection-algebra-ltl/) | [PDF](https://l3ragio.github.io/research/papers/intersection-algebra-ltl/paper.pdf) | 2026-09-29 | Yes | Indexed (self-canonical) | Unverified | Monitor - indexed |
| MCK Region Transitions: Restricted Realization Mechanisms and Their Limits | [HTML](https://l3ragio.github.io/research/papers/mck-region-transitions/) | [PDF](https://l3ragio.github.io/research/papers/mck-region-transitions/paper.pdf) | 2026-09-29 | Yes | Indexed (self-canonical) | Unverified | Monitor - indexed |
| Meaning, Opacity, and Function: An Observer-Relative Classification of Artifacts | [HTML](https://l3ragio.github.io/research/papers/meaning-opacity-function/) | [PDF](https://l3ragio.github.io/research/papers/meaning-opacity-function/paper.pdf) | 2026-08-19 | Yes | Unknown to Google | Unverified | Monitor - sitemap discovery |
| Synthesizing Antecedent and Defeater Structure in Exact Neural Causal Laws by Direct Editing and Training | [HTML](https://l3ragio.github.io/research/papers/neural-causal-law-synthesis/) | [PDF](https://l3ragio.github.io/research/papers/neural-causal-law-synthesis/paper.pdf) | 2026-11-12 | Yes | Indexed (self-canonical) | Unverified | Monitor - indexed |
| Refinement-Based Confirmation of Liveness Properties from Monitor Verdict Traces: A Hensel-Newton Approach | [HTML](https://l3ragio.github.io/research/papers/refinement-confirmation-liveness/) | [PDF](https://l3ragio.github.io/research/papers/refinement-confirmation-liveness/paper.pdf) | 2026-08-20 | Yes | Unknown to Google | Unverified | Monitor - sitemap discovery |
| Touch and Crossing: Dual Primitive Modalities of Threshold Monitors | [HTML](https://l3ragio.github.io/research/papers/touch-and-crossing/) | [PDF](https://l3ragio.github.io/research/papers/touch-and-crossing/paper.pdf) | 2026-09-29 | Yes | Unknown to Google | Unverified | Monitor - sitemap discovery |
| Verification Policies under Semantic Decoding in MCK | [HTML](https://l3ragio.github.io/research/papers/verification-policies-semantic-decoding/) | [PDF](https://l3ragio.github.io/research/papers/verification-policies-semantic-decoding/paper.pdf) | 2026-11-23 | Yes | Indexed (self-canonical) | Unverified | Monitor - indexed |
| Elements of safe and aligned Artificial General Intelligence | [HTML](https://l3ragio.github.io/research/thesis/) | [Public IRIS PDF](https://iris.uniroma1.it/bitstream/11573/1780148/1/Tesi_dottorato_Bragetti_oscurata.pdf) | 2026-10-22 | Yes | Unknown to Google | Unverified | Monitor - canonical thesis record at IRIS |
