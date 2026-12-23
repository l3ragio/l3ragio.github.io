import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
import { join } from 'node:path';
import { chromium } from 'playwright';

const [site, screenshots] = process.argv.slice(2);
if (!site) {
  console.error('Usage: node scripts/browser_smoke.mjs SITE_URL [SCREENSHOT_DIR]');
  process.exit(2);
}

const widths = [320, 360, 375, 390, 430, 768, 1024, 1440];
const screenshotWidths = [390, 768, 1440];
const paths = {
  home: '/',
  research: '/research/',
  catalogue: '/research/papers/',
  paper: '/research/papers/verification-policies-semantic-decoding/',
  thesis: '/research/thesis/',
  about: '/about/',
  categories: '/categories/',
  archives: '/archives/',
  post: '/posts/two-facts-beyond-the-verdict/',
  legacy: '/posts/a7953a82fd2b/',
  story: '/posts/the-gazelle-and-the-lion/',
  tags: '/tags/',
};
const platforms = new Map([
  ['Zenodo', 'https://zenodo.org/search?q=metadata.creators.person_or_org.name%3A%22Bragetti%2C%20Davide%22&l=list&p=1&s=30&sort=newest'],
  ['alphaXiv', 'https://www.alphaxiv.org/@davide-bragetti'],
  ['Google Scholar', 'https://scholar.google.com/citations?user=Fs4CwvwAAAAJ'],
]);

const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH });
const failures = [];
let passed = 0;

async function check(label, run) {
  try {
    await run();
    passed++;
  } catch (error) {
    failures.push(label);
    console.error(`${label}: ${error.message}`);
  }
}

async function open(page, path) {
  const response = await page.goto(new URL(path, site).href, { waitUntil: 'load' });
  assert.equal(response?.status(), 200, path);
  await page.locator('main').waitFor();
}

async function snapshot(locator, name) {
  if (screenshots) await locator.screenshot({ path: join(screenshots, name), animations: 'disabled' });
}

async function testSearch(page, mobile) {
  if (mobile) await page.locator('#search-trigger').tap();
  const input = page.locator('#search-input');
  await input.waitFor();
  await input.pressSequentially('Kerberos');
  await page.locator('#search-results a[href="/posts/a7953a82fd2b/"]').waitFor();
  assert.equal(await page.locator('#post-list').isVisible(), false);
  if (mobile) {
    await page.locator('#search-cancel').tap();
    await page.locator('#post-list').waitFor();
    assert.equal(await input.isVisible(), false);
  } else {
    await input.fill('');
    await page.locator('#post-list').waitFor();
  }
}

async function checkSidebarProfiles(page, targetSize) {
  const strip = page.locator('#sidebar .sidebar-bottom');
  for (const [label, href] of platforms) {
    const link = strip.getByRole('link', { name: label, exact: true });
    await link.waitFor();
    assert.equal(await link.getAttribute('href'), href);
    assert.equal(await page.getByRole('link', { name: label, exact: true }).count(), 1);
    const icon = link.locator('.scholarly-icon');
    assert.match(await icon.evaluate(el => getComputedStyle(el).maskImage), /\/assets\/img\/scholar\//);
    const fits = await link.evaluate((el, size) => {
      const box = el.getBoundingClientRect();
      const bounds = el.parentElement.getBoundingClientRect();
      return box.width >= size && box.height >= size &&
        box.left >= bounds.left && box.right <= bounds.right;
    }, targetSize);
    assert.ok(fits, `${label} is a usable target inside the sidebar`);
  }
}

async function checkChangingCrossings(page, compact) {
  const result = await page.evaluate(isCompact => {
    const rings = [...document.querySelectorAll('.ambient-ring')]
      .filter(ring => ring.getClientRects().length > 0);
    const animations = rings.map(ring => ring.getAnimations()[0]);
    const region = isCompact
      ? document.querySelector('#post-list .card-body').getBoundingClientRect()
      : {
          left: document.querySelector('#sidebar').getBoundingClientRect().right,
          right: innerWidth,
          top: document.querySelector('#topbar-wrapper').getBoundingClientRect().bottom,
          bottom: innerHeight,
        };
    const framesByThird = [0, 0, 0];
    const configurations = new Set();
    let intersectingFrames = 0;

    function crossingPositions(a, b) {
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const distance = Math.hypot(dx, dy);

      // Exclude nested rings and near tangencies before locating the two crossings.
      if (distance <= Math.abs(a.radius - b.radius) + 3 ||
          distance >= a.radius + b.radius - 3) return [];

      const along = (a.radius ** 2 - b.radius ** 2 + distance ** 2) / (2 * distance);
      const across = Math.sqrt(a.radius ** 2 - along ** 2);
      return [-1, 1].flatMap(sign => {
        const x = a.x + (along * dx - sign * across * dy) / distance;
        const y = a.y + (along * dy + sign * across * dx) / distance;
        return x > region.left && x < region.right && y > region.top && y < region.bottom ? [x] : [];
      });
    }

    for (const animation of animations) animation.pause();

    for (let time = 0; time <= 8000; time += 1000) {
      for (const animation of animations) animation.currentTime = time;
      const circles = rings.map(ring => {
        const box = ring.getBoundingClientRect();
        const style = getComputedStyle(ring);
        const matrix = new DOMMatrixReadOnly(style.transform);
        return {
          x: box.x + box.width / 2,
          y: box.y + box.height / 2,
          radius: parseFloat(style.width) * Math.hypot(matrix.a, matrix.b) / 2,
        };
      });
      const crossingPairs = [];
      const crossedThirds = new Set();
      circles.forEach((circle, i) => {
        circles.slice(i + 1).forEach((other, offset) => {
          const crossings = crossingPositions(circle, other);
          if (crossings.length) crossingPairs.push(`${i}-${i + offset + 1}`);
          for (const x of crossings) {
            crossedThirds.add(Math.floor(3 * (x - region.left) / (region.right - region.left)));
          }
        });
      });
      for (const third of crossedThirds) framesByThird[third]++;
      if (crossingPairs.length >= 2) intersectingFrames++;
      if (crossingPairs.length) configurations.add(crossingPairs.join(','));
    }

    for (const animation of animations) animation.play();
    return { ringCount: rings.length, intersectingFrames, configurations: configurations.size, framesByThird };
  }, compact);
  assert.equal(result.ringCount, compact ? 16 : 18);
  assert.ok(result.intersectingFrames >= 5, `only ${result.intersectingFrames} frames with multiple crossings`);
  assert.ok(result.configurations >= 4, `only ${result.configurations} crossing configurations`);
  if (!compact) {
    assert.ok(result.framesByThird.every(count => count >= 2),
      `desktop crossing frames by third: ${result.framesByThird.join(', ')}`);
  }
}

try {
  if (screenshots) await mkdir(screenshots, { recursive: true });

  for (const width of widths) {
    const mobile = width <= 768;
    const context = await browser.newContext({
      viewport: { width, height: width <= 430 ? 844 : 960 },
      hasTouch: mobile,
      isMobile: mobile,
      deviceScaleFactor: 1,
      reducedMotion: 'reduce',
    });
    try {
      await Promise.all(Object.entries(paths).map(([name, path]) => check(`${path} at ${width}px`, async () => {
        const page = await context.newPage();
        const errors = [];
        page.on('pageerror', error => errors.push(error.message));
        try {
          await open(page, path);
          await page.evaluate(() => document.fonts.ready);
          const size = await page.evaluate(() => ({
            viewport: document.documentElement.clientWidth,
            scroll: document.documentElement.scrollWidth,
          }));
          assert.equal(size.viewport, width);
          assert.ok(size.scroll <= width + 1, `document scroll width is ${size.scroll}px`);
          assert.deepEqual(errors, []);
          if (screenshots && screenshotWidths.includes(width)) {
            await snapshot(page, `${name}-${width}.png`);
          }
        } finally {
          await page.close();
        }
      })));
    } finally {
      await context.close();
    }
  }

  const mobile = await browser.newContext({
    viewport: { width: 390, height: 844 },
    hasTouch: true,
    isMobile: true,
    reducedMotion: 'reduce',
  });
  const page = await mobile.newPage();
  await check('mobile drawer, category selection, and browser history', async () => {
    await open(page, paths.home);
    const menu = page.locator('#sidebar');
    const trigger = page.locator('#sidebar-trigger');
    assert.equal(await menu.isVisible(), false, 'closed drawer is hidden');
    await trigger.tap();
    await menu.waitFor();
    await page.locator('#mask').tap({ position: { x: 375, y: 100 } });
    await menu.waitFor({ state: 'hidden' });
    await trigger.tap();
    await menu.waitFor();
    await checkSidebarProfiles(page, 44);
    const studio = menu.getByRole('link', { name: 'Studio', exact: false });
    assert.equal(new URL(await studio.getAttribute('href'), site).pathname, '/neural-causal-laws-studio/');
    assert.equal(await page.locator('main a[href$="/neural-causal-laws-studio/"]').count(), 0);
    const categories = menu.locator('a[href="/categories/"]');
    await categories.waitFor();
    await snapshot(page, 'mobile-navigation.png');
    await categories.tap();
    await page.waitForURL('**/categories/');
    const formalMethods = page.locator('main a[href="/categories/formal-methods/"]').first();
    await formalMethods.tap();
    await page.waitForURL('**/categories/formal-methods/');
    await page.goBack();
    assert.equal(new URL(page.url()).pathname, paths.categories);
    await page.goForward();
    assert.equal(new URL(page.url()).pathname, '/categories/formal-methods/');
  });

  await check('home filter, keyboard focus, saved selection, and reset', async () => {
    await open(page, paths.home);
    const filter = page.locator('#category-filter button[data-category="formal-methods"]');
    const cards = page.locator('#post-list .card-wrapper:visible');
    const before = await cards.count();
    assert.ok(before > 0);
    await filter.focus();
    await page.keyboard.press('Space');
    assert.equal(await filter.getAttribute('aria-pressed'), 'false');
    assert.ok(await cards.count() < before);
    assert.ok(await filter.evaluate(button => button.matches(':focus-visible')));
    await page.reload({ waitUntil: 'load' });
    assert.equal(await filter.getAttribute('aria-pressed'), 'false');
    await page.locator('#filter-reset').tap();
    assert.equal(await cards.count(), before);
  });

  await check('touch search, visible results, and cancel', async () => {
    await open(page, paths.home);
    await testSearch(page, true);
  });
  await check('mobile rings cross in changing configurations', async () => {
    await open(page, paths.home);
    await checkChangingCrossings(page, true);
  });
  await check('mobile Contents and Share have labeled touch targets and open their dialogs', async () => {
    await open(page, paths.post);
    const contents = page.locator('#toc-bar').getByRole('button', { name: 'Table of contents', exact: true });
    assert.equal((await contents.innerText()).trim(), 'Contents');
    const contentsSize = await contents.boundingBox();
    assert.ok(contentsSize && contentsSize.width >= 44 && contentsSize.height >= 44);
    await contents.tap();
    const toc = page.locator('#toc-popup');
    await toc.waitFor();
    await toc.getByRole('button', { name: 'Close', exact: true }).tap();
    await toc.waitFor({ state: 'hidden' });

    const trigger = page.locator('#toc-bar').getByRole('button', { name: 'Share', exact: true });
    assert.equal((await trigger.innerText()).trim(), 'Share');
    const size = await trigger.boundingBox();
    assert.ok(size && size.width >= 44 && size.height >= 44);
    await trigger.tap();
    const dialog = page.getByRole('dialog', { name: 'Share', exact: true });
    await dialog.waitFor();
    await dialog.getByRole('button', { name: 'Close', exact: true }).tap();
    await dialog.waitFor({ state: 'hidden' });
  });
  await check('frontier sampling separates the sample record from the full model', async () => {
    await open(page, '/posts/understanding-versus-complexity/#frontier-lab');
    const lab = page.locator('#frontier-lab');
    const verdicts = lab.locator('.frontier-outcomes');
    const phase = lab.getByRole('slider', { name: /Sampling offset/ });
    const recovery = lab.getByRole('slider', { name: /Recovery window/ });
    const statementVerdicts = (index) => verdicts.nth(index).locator('[data-verdict]').allTextContents();

    assert.deepEqual(await statementVerdicts(1), ['Falsified', 'Undetermined']);
    assert.deepEqual(await statementVerdicts(2), ['Confirmed']);
    await phase.press('End');
    assert.deepEqual(await statementVerdicts(1), ['Falsified', 'Falsified']);
    assert.deepEqual(await statementVerdicts(2), ['Falsified']);
    await lab.getByRole('button', { name: 'Sample every tick' }).tap();
    assert.deepEqual(await statementVerdicts(3), ['Falsified', 'Falsified']);
    await recovery.press('ArrowRight');
    assert.deepEqual(await statementVerdicts(3), ['Confirmed', 'Confirmed']);
    assert.equal(await verdicts.nth(3).locator('small').last().textContent(), 'Tick 8');

    await lab.getByText('Available primitives', { exact: true }).tap();
    assert.equal(await lab.locator('.frontier-plot').count(), 2);
    assert.deepEqual(await statementVerdicts(0), ['Confirmed', 'Confirmed']);
    await lab.getByLabel('Use certified rules').uncheck();
    assert.deepEqual(await statementVerdicts(0), ['Falsified', 'Falsified']);

    await lab.getByText('Reach & understanding', { exact: true }).tap();
    assert.equal(await lab.locator('.frontier-plot').count(), 3);
    assert.deepEqual(await statementVerdicts(0), ['Confirmed', 'Undetermined']);
    assert.deepEqual(await statementVerdicts(1), ['Falsified', 'Undetermined']);
    await snapshot(lab, 'frontier-lab-mobile.png');
  });
  await mobile.close();

  const desktop = await browser.newContext({ viewport: { width: 1440, height: 960 } });
  const desktopPage = await desktop.newPage();
  await check('desktop search and clear', async () => {
    await open(desktopPage, paths.home);
    await testSearch(desktopPage, false);
  });

  await check('scholarly icons in the desktop sidebar', async () => {
    await open(desktopPage, paths.home);
    await checkSidebarProfiles(desktopPage, 40);
    await desktopPage.locator('#sidebar').getByRole('link', { name: 'Zenodo' }).focus();
    assert.ok(await desktopPage.locator('#sidebar').getByRole('link', { name: 'Zenodo' })
      .evaluate(link => link.matches(':focus-visible')));
    await snapshot(desktopPage.locator('#sidebar .sidebar-bottom'), 'sidebar-scholarly-profiles.png');
  });

  await check('home pointer stays stable at post edges and over the background', async () => {
    await open(desktopPage, paths.home);
    const cards = desktopPage.locator('#post-list a.post-preview');
    const first = await cards.first().boundingBox();
    const second = await cards.nth(1).boundingBox();
    assert.ok(first && second, 'Expected two visible post cards');

    const x = first.x + first.width / 2;
    const bottom = first.y + first.height;
    const panel = await desktopPage.locator('#panel-wrapper').boundingBox();
    assert.ok(panel, 'Expected a desktop sidebar panel');

    const points = [
      { x: panel.x + panel.width / 2, y: second.y + second.height / 2, overPost: false },
      { x, y: bottom + 3, overPost: false },
      { x, y: bottom - 1, overPost: true },
    ];

    for (const { x, y, overPost } of points) {
      await desktopPage.mouse.move(x, y);
      const stable = await desktopPage.evaluate(async ({ x, y, overPost }) => {
        for (let frame = 0; frame < 20; frame++) {
          await new Promise(resolve => requestAnimationFrame(resolve));
          const hit = document.elementFromPoint(x, y);
          if (!hit || Boolean(hit.closest('a.post-preview')) !== overPost ||
              (getComputedStyle(hit).cursor === 'pointer') !== overPost) return false;
        }
        return true;
      }, { x, y, overPost });
      assert.ok(stable, `Unexpected pointer at (${x}, ${y}), over post: ${overPost}`);
    }
  });

  await check('ambient rings stay visibly in motion under both system settings', async () => {
    const selector = '.ambient-rings[aria-hidden="true"] > .ambient-ring';
    const rings = desktopPage.locator(selector);
    assert.equal(await rings.count(), 18);
    for (const reducedMotion of ['no-preference', 'reduce']) {
      await desktopPage.emulateMedia({ reducedMotion });
      const startingPoints = await rings.evaluateAll(elements =>
        elements.map(el => {
          const box = el.getBoundingClientRect();
          return [box.x + box.width / 2, box.y + box.height / 2];
        })
      );
      await desktopPage.waitForFunction(({ selector, startingPoints }) =>
        [...document.querySelectorAll(selector)].every((el, i) => {
          const box = el.getBoundingClientRect();
          const [x, y] = startingPoints[i];
          return getComputedStyle(el).animationIterationCount === 'infinite' &&
            Math.hypot(box.x + box.width / 2 - x, box.y + box.height / 2 - y) > 2;
        }),
      { selector, startingPoints }, { timeout: 3000 });
    }
  });

  await check('desktop rings cross in changing configurations', async () => {
    await checkChangingCrossings(desktopPage, false);
  });

  await check('catalogue navigation, article PDF, and DOI', async () => {
    await open(desktopPage, paths.research);
    const catalogueLink = desktopPage.locator('main a[href="/research/papers/"]:visible').first();
    await catalogueLink.click();
    await desktopPage.waitForURL('**/research/papers/');
    const paperLink = desktopPage.locator(`main a[href="${paths.paper}"]:visible`).first();
    await paperLink.click();
    await desktopPage.waitForURL(`**${paths.paper}`);
    const main = desktopPage.locator('main');
    const pdf = main.getByRole('link', { name: 'PDF (full text)' });
    const pdfUrl = new URL(await pdf.getAttribute('href'), site);
    assert.equal(pdfUrl.pathname, paths.paper + 'paper.pdf');
    const pdfResponse = await desktop.request.get(pdfUrl.href);
    assert.equal(pdfResponse.status(), 200);
    assert.match(pdfResponse.headers()['content-type'], /^application\/pdf\b/);
    const body = await pdfResponse.body();
    assert.equal(body.subarray(0, 5).toString(), '%PDF-');
    const doi = await main.locator('a[href^="https://doi.org/"]').first().getAttribute('href');
    assert.match(doi, /^https:\/\/doi\.org\/10\.5281\/zenodo\.\d+$/);

  });
  await desktop.close();

  const noScript = await browser.newContext({
    javaScriptEnabled: false,
    viewport: { width: 390, height: 844 },
  });
  const crawl = await noScript.newPage();
  await check('home, paper and PDF access with JavaScript disabled', async () => {
    await open(crawl, paths.home);
    assert.equal(await crawl.locator('#category-filter').isVisible(), false);
    await crawl.locator('#post-list .card-wrapper a').first().waitFor();
    await open(crawl, paths.catalogue);
    await crawl.locator(`main a[href="${paths.paper}"]`).first().click();
    await crawl.waitForURL(`**${paths.paper}`);
    await crawl.getByRole('heading', { name: 'Abstract', exact: true }).waitFor();
    assert.ok((await crawl.locator('.paper-abstract').innerText()).trim().length > 100);
    await crawl.getByRole('link', { name: 'PDF (full text)' }).waitFor();
  });
  await noScript.close();
} finally {
  await browser.close();
}

console.log(`Browser smoke checks: ${passed} passed, ${failures.length} failed.`);
process.exitCode = Number(failures.length > 0);
