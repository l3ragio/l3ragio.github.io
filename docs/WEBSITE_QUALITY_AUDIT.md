# Website quality audit

Audit date 10 December 2026. The deployed baseline was the GitHub Pages build from main commit `864d5e0` (PR #19). The local comparison uses separate production Jekyll builds served on loopback from the same Windows/WSL host. [Public site](https://l3ragio.github.io/) · [Pages build](https://github.com/l3ragio/l3ragio.github.io/actions/runs/46724113028) · [Baseline PR checks](https://github.com/l3ragio/l3ragio.github.io/actions/runs/46724081815)

## Baseline

- Jekyll with Chirpy builds static files in a read-only pull-request workflow. The production workflow builds on pushes to main, runs HTMLProofer and scholarly checks, and deploys a Pages artifact. Shared Sass, Liquid templates, and small browser scripts extend the theme.
- The production build contained 112 HTML files and 111 sitemap entries. It contained 16 posts, three Visual Stories, 18 hosted scholarly papers, the doctoral thesis, the research index, project pages, the paper catalogue, and the home, category, tag, archive and profile pages.
- Layout changes include 380, 576, 768 and 992 px thresholds. The sidebar and search switch presentation at 850 px. Desktop sidebar rules also change at 1650 px. The audit tested 320, 360, 375, 390, 430, 768, 1024 and 1440 px, using touch at 768 px and below and pointer above.
- Twelve representative routes had no document-level overflow in the 96 baseline page/width checks. Narrow filter controls were crowded, top-bar controls measured 33 × 22 CSS px, and the filter reset measured 40 × 22 CSS px. Home card titles were all level-one headings.
- Search handlers ran, but the CSS lacked the display rules required by the classes they toggled. The mobile search control could not reveal the input. Desktop search generated an article hit inside a hidden results panel.
- axe flagged the disabled-zoom viewport, missing names on post contents controls and heading permalinks, several accessible-name mismatches, and research roadmap arrows that measured 3.77:1 contrast. These checks cover a subset of [WCAG 2.2](https://www.w3.org/TR/WCAG22/).
- Chrome reported no JavaScript exceptions across the tested routes. Lighthouse emitted a jsDelivr source-map diagnostic. Asset requests cancelled during navigation were treated as cancellations.
- Nu HTML Checker 26.12.9 reported 45 errors across eight posts. It flagged 39 Rouge line-number tables nested inside `code` elements and six heading-level skips. The tables and headings came from existing post content and its rendering pipeline.

## Performance diagnosis

A cold public-site Lighthouse 12.8.2 run on Chrome 158 scored the home page **72 / 94 / 100 / 100** in performance, accessibility, best practices and SEO under its default mobile simulation. Home LCP was **8.93 s**, TBT **12 ms**, and CLS **0.0004**. Its LCP image was the first card hero. Lighthouse measured 2.54 s of request delay and 4.95 s of resource load time in that LCP breakdown, and five other card images transferred 15.6 MB in total. The first hero had been marked lazy and the largest images were original PNGs.

A Chrome DevTools trace used a 390 px touch viewport, 4× CPU slowdown, a 1 s idle period, and a 1.8 s controlled scroll. Blocking only the background script in the comparison removed 51–52 full-viewport canvas clears and 714–728 strokes per idle second, plus up to 1,274 strokes in the scroll interval on the live site. Animation frame callback time fell from 151 to 96 ms on home and from 305 to 105 ms in the illustrated post. The frame-interval p95 stayed near 20.1–20.2 ms in both variants. One 100 ms research frame and one 40 ms story frame occurred in the animated runs. Those individual outliers do not establish the cause of the originally reported stutter. The continuous redraw work was measurable without a page interaction.

The illustrated post had the most prominent desktop layout shift. Lighthouse associated the largest shift with late web fonts around the article content. Its hero was also identified as a lazy LCP element. [Lighthouse](https://developer.chrome.com/docs/lighthouse/overview) · [Web Vitals](https://web.dev/articles/vitals)

## Matched local Lighthouse runs

Each row shows baseline → candidate under the same Lighthouse 12.8.2 and Chrome 158 configuration. Mobile uses the default simulated network and 4× CPU slowdown. Desktop uses 1440 × 960 at 1× CPU, 40 ms RTT and 10,240 Kbps. Each run used a fresh browser profile over the same plain HTTP/1.0 loopback server and made the normal third-party requests. Observed LCP is the measured unthrottled browser trace value. Local HTTP transport has different compression and connection behavior from GitHub Pages. These single runs include variation in the host, third-party responses, font timings and Lighthouse simulation.

| Page | Profile | Lighthouse P/A/BP/SEO | Simulated LCP (s) | Observed LCP (ms) | TBT (ms) | CLS | Transfer (MB) |
|---|---|---|---:|---:|---:|---:|---:|
| Home | Mobile | 69/94/100/100 → 62/100/100/100 | 18.14 → 10.80 | 830 → 734 | 12 → 6 | 0.003 → 0.003 | 17.80 → 2.31 |
| Research | Mobile | 78/86/100/100 → 68/100/100/100 | 4.66 → 5.94 | 547 → 573 | 22 → 4 | 0.000 → 0.000 | 1.43 → 1.43 |
| Paper | Mobile | 84/95/100/100 → 84/100/100/100 | 4.06 → 3.98 | 536 → 485 | 15 → 2 | 0.000 → 0.000 | 1.32 → 1.31 |
| Illustrated post | Mobile | 68/84/100/100 → 61/100/100/100 | 9.31 → 13.72 | 661 → 754 | 8 → 4 | 0.115 → 0.000 | 3.35 → 3.34 |
| Home | Desktop | 78/85/100/100 → 86/96/100/100 | 3.20 → 2.09 | 777 → 939 | 0 → 0 | 0.002 → 0.001 | 17.81 → 2.31 |
| Research | Desktop | 87/86/100/100 → 89/100/100/100 | 1.91 → 1.67 | 734 → 714 | 0 → 0 | 0.001 → 0.000 | 1.43 → 1.43 |
| Paper | Desktop | 97/88/100/100 → 97/100/100/100 | 1.03 → 1.02 | 533 → 483 | 0 → 0 | 0.002 → 0.000 | 1.32 → 1.31 |
| Illustrated post | Desktop | 73/90/100/100 → 78/100/100/100 | 2.74 → 2.72 | 859 → 917 | 0 → 0 | 0.156 → 0.050 | 3.35 → 3.34 |

The home transfer fell about 87%. The eager first thumbnail started loading immediately and transferred about 105 KB. The first implementation deferred the filter toolbar's layout until JavaScript ran and produced mobile CLS 0.188. The final implementation renders the controls in place with a no-script fallback. The illustrated article's desktop CLS reached 0.050 in the final sample after prioritizing its hero and making late typography swaps optional. Simulated mobile performance scores remain below 90. The largest remaining costs in the home trace include render-blocking CSS and third-party fonts. The illustrated post still transfers about 3.35 MB, including its original images.

Local candidate DevTools captures recorded zero idle canvas clears or scroll strokes. Across the 2.8 s controlled window, animation frame callback time in the local baseline → candidate went 154 → 94 ms on home, 113 → 80 ms on research, and 145 → 80 ms in the illustrated post. Frame-interval p95 was about 20.1–20.2 ms in both versions, and the final research sample still had a single long frame. The final home and article traces also spent more time in style-tree updates during this scroll than in the baseline trace. The sustained animated background cost was removed. Overall interaction smoothness still depends on the device, content and browser.

[Raw measurement summaries](website-audit/measurements.json)

## Reproducing the browser checks

Serve a production build of the site using the normal workflow. Run these commands from the repository root with Node.js available.

```sh
npm install --no-save --package-lock=false playwright@1.65.2
npx playwright install chromium
node scripts/browser_smoke.mjs http://127.0.0.1:4011 /tmp/site-screenshots
```

With a compatible installed Chrome, set `CHROME_PATH` to its executable to reuse it. The optional screenshot directory receives viewport captures, the open mobile drawer and the scholarly footer. The smoke check runs in both touch and pointer contexts. It checks all representative page/width combinations, then tests drawer navigation, category selection, browser history, keyboard filter controls and persistence, desktop and touch search, a catalogue-to-paper flow, PDF service, DOI and profile URLs, and the article crawl path with JavaScript disabled.

## Validation and known limitations

- The final browser run passed 102 checks. The route and overflow matrix tested all 12 routes at eight widths, followed by six interaction checks. Search and drawer transitions were also verified at 768, 849, 850, 900, 991, 992 and 1024 px.
- Chrome and axe completed the representative mobile checks with zero page exceptions or detected accessibility violations on the tested home, research, paper, profile, legacy post and illustrated post. The sidebar, filter and search controls now support keyboard and touch, and article controls and permalinks have accessible names.
- Nu HTML Checker reported **45 → 45** errors with the same two categories and affected posts. The static site had no new Nu errors in the audited build. Changing the Rouge highlight wrapper would require checking CSS and clipboard behavior. The remaining level skips are in existing post content.
- HTMLProofer passed the 112 built HTML files for internal links. The scholarly validator passed 18 papers and the thesis. All 34 Python unit tests passed. The browser check also opened a representative local PDF, verified its response type and signature, and checked destination URLs for the three scholarly profiles. The reconciliation matrix records external publication and profile verification separately.
- The final build contained 319 distinct external HTTP(S) links. Automated checks returned 200 for 283 and confirmed two 404s in the Medium import at `/posts/685de7093e5/`. They were a Sapienza 2019 course-detail link and the article on unpacking by Marco Ramilli. The other results were redirects, access challenges, blocks, rate limits or timeouts. Review of the authoritative publication sources corroborated the exact DOIs, scholarly records and profile destinations.
- Some compact blog share controls, mobile contents and language controls, research timeline labels, and desktop pagination and recent-post links still measure below 24 CSS px in one dimension. No full screen-reader conformance audit was performed.
- Field Core Web Vitals and p75 INP were unavailable in this run. Lighthouse TBT and browser frame timings are laboratory measurements.

[Mobile screenshots before and after](website-audit/mobile-comparison.webp) · [Tablet and desktop screenshots before and after](website-audit/tablet-desktop-comparison.webp) · [Scholarly footer screenshot](website-audit/scholarly-footer.png)
