# Website quality audit

Audit date 10 December 2026. The deployed baseline was the GitHub Pages build from main commit `864d5e0` (PR #19). The local comparison uses separate production Jekyll builds served on loopback from the same Windows/WSL host. [Public site](https://l3ragio.github.io/) · [Pages build](https://github.com/l3ragio/l3ragio.github.io/actions/runs/46724113028) · [Baseline PR checks](https://github.com/l3ragio/l3ragio.github.io/actions/runs/46724081815)

## Baseline

- Jekyll with Chirpy builds static files in a read-only pull-request workflow. The production workflow builds on pushes to main, runs HTMLProofer and scholarly checks, and deploys a Pages artifact. Shared Sass, Liquid templates, and small browser scripts extend the theme.
- The production build contained 112 HTML files and 111 sitemap entries. It contained 16 posts, three Visual Stories, 18 hosted scholarly papers, the doctoral thesis, the research index, project pages, the paper catalogue, and the home, category, tag, archive and profile pages.
- Site layout changes at 380, 768 and 992 px. Search switches presentation at 850 px. Desktop sidebar rules also change at 1650 px. The audit tested 320, 360, 375, 390, 430, 768, 1024 and 1440 px, using touch at 768 px and below and pointer above.
- Twelve representative routes had no document-level overflow in the 96 baseline page/width checks. Narrow filter controls were crowded, top-bar controls measured 33 × 22 CSS px, and the filter reset measured 40 × 22 CSS px. Home card titles were all level-one headings.
- Search handlers ran, but the CSS lacked the display rules required by the classes they toggled. The mobile search control could not reveal the input. Desktop search generated an article hit inside a hidden results panel.
- axe flagged the disabled-zoom viewport, missing names on post contents controls and heading permalinks, several accessible-name mismatches, and research roadmap arrows that measured 3.77:1 contrast. These checks cover a subset of [WCAG 2.2](https://www.w3.org/TR/WCAG22/).
- Chrome reported no JavaScript exceptions across the tested routes. Lighthouse emitted a jsDelivr source-map diagnostic. Asset requests cancelled during navigation were treated as cancellations.
- Nu HTML Checker 26.12.9 reported 45 errors across eight posts. It flagged 39 Rouge line-number tables nested inside `code` elements and six heading-level skips. The tables and headings came from existing post content and its rendering pipeline.

## Performance diagnosis

A cold public-site Lighthouse 12.8.2 run on Chrome 158 scored the home page **72 / 94 / 100 / 100** in performance, accessibility, best practices and SEO under its default mobile simulation. Home LCP was **8.93 s**, TBT **12 ms**, and CLS **0.0004**. Its LCP image was the first card hero. Lighthouse measured 2.54 s of request delay and 4.95 s of resource load time in that LCP breakdown, and five other card images transferred 15.6 MB in total. The first hero had been marked lazy and the largest images were original PNGs.

A Chrome DevTools trace used a 390 px touch viewport, 4× CPU slowdown, a 1 s idle period, and a 1.8 s controlled scroll. Blocking only the background script in the comparison removed 51–52 full-viewport canvas clears and 714–728 strokes per idle second, plus up to 1,274 strokes in the scroll interval on the live site. Animation frame callback time fell from 151 to 96 ms on home and from 305 to 105 ms in the illustrated post. The frame-interval p95 stayed near 20.1–20.2 ms in both variants. One 100 ms research frame and one 40 ms story frame occurred in the animated runs. Those individual outliers do not establish the cause of the originally reported stutter. The continuous redraw work was measurable without a page interaction.

The illustrated post had the most prominent desktop layout shift. Lighthouse associated the largest shift with late web fonts around the article content. Its hero was also identified as a lazy LCP element. [Lighthouse](https://developer.chrome.com/docs/lighthouse/overview) · [Web Vitals](https://web.dev/articles/vitals)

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
- Some compact blog share controls, the mobile contents and language controls, and linked research timeline labels still measure below 24 CSS px in one dimension. No full screen-reader conformance audit was performed.
- Field Core Web Vitals and p75 INP were unavailable in this run. Lighthouse TBT and browser frame timings are laboratory measurements.

[Mobile screenshots before and after](website-audit/mobile-comparison.webp) · [Tablet and desktop screenshots before and after](website-audit/tablet-desktop-comparison.webp) · [Scholarly footer screenshot](website-audit/scholarly-footer.png)
