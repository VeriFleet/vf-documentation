import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';

// Screenshots for the review help pages (Checks/FollowUpCheck*, Checks/FollowUpCheckList*).
// Needs a local AdminPanel with the two sample reviews of the fictional "Erika Mustermann"
// (see tools/README.md, section "Nachkontrolle"). The reviewer account must be a fictional person:
// its name shows in the header and in the mail preview.
//
// STEP=main     queue, dialog overview, image patterns, both tabs, decision (sample with licence number)
// STEP=first    licence number box "first check" (sample without licence number)
// STEP=differs  licence number box "number differs" (master number changed beforehand, see README)
//
// Afterwards scale to the width used in the help: sips --resampleWidth 1700 docs/Checks/images/nachkontrolle-*.png
const BASE = process.env.BASE || 'http://localhost:5001';
const EMAIL = process.env.EMAIL;
const PW = process.env.PW;
const OUT = process.env.OUT || '../../docs/Checks/images';
const LANGS = (process.env.LANGS || 'de,en').split(',');
const STEPS = (process.env.STEP || 'main,first').split(',');

if (!EMAIL || !PW) throw new Error('EMAIL and PW of the fictional reviewer account are required');

const CULTURE = { de: 'c=de-DE|uic=de-DE', en: 'c=en-US|uic=en-US' };
const TEXT = {
  de: {
    template: 'Rückfrage – neues Foto',
    message: 'Auf dem Foto ist das Sicherheitsmerkmal rechts unten auf der Vorderseite nicht zu erkennen. Bitte fotografiere die Vorderseite noch einmal ohne Spiegelung.',
  },
  en: {
    template: 'Query – new photo',
    message: 'The security feature at the bottom right of the front is not visible in the photo. Please take another photo of the front without reflections.',
  },
};
// Rows are sorted by date, newest first: 0 = sample without licence number, 1 = sample with licence number.
const ROW_FIRST_CHECK = 0;
const ROW_WITH_NUMBER = 1;

const file = (lang, name) => `${OUT}/${name}${lang === 'de' ? '' : `.${lang}`}.png`;

async function settle(page, ms = 1500) {
  await page.waitForLoadState('networkidle').catch(() => {});
  await page.waitForTimeout(ms);
}

async function dropNotifications(page) {
  await page.waitForTimeout(500);
  await page.evaluate(() => document.querySelectorAll('.rz-notification').forEach((n) => n.remove()));
}

async function login(page) {
  await page.goto(`${BASE}/login`, { waitUntil: 'networkidle' });
  await page.fill('input[name="Email"]', EMAIL);
  await page.fill('input[name="Password"]', PW);
  await page.click('button[type="submit"]');
  await page.waitForURL((url) => !url.pathname.startsWith('/login'), { timeout: 20000 });
  await settle(page);
}

async function openQueue(page) {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(`${BASE}/manual-checkup-required`, { waitUntil: 'networkidle' });
  await settle(page);
  await dropNotifications(page);
}

async function openReview(page, row) {
  await openQueue(page);
  await page.locator('.rz-data-row').nth(row).click();
  await page.waitForSelector('.nachkontrolle-dialog #evidence', { timeout: 20000 });
  await page.waitForFunction(() => [...document.querySelectorAll('.nachkontrolle-dialog img')].every((i) => i.complete));
  await settle(page, 1000);
  await dropNotifications(page);
}

async function tall(page) {
  await page.setViewportSize({ width: 1440, height: 3400 });
  await settle(page, 1000);
}

async function shoot(locator, path) {
  await locator.screenshot({ path });
  console.log('  ->', path);
}

const browser = await chromium.launch();
for (const lang of LANGS) {
  mkdirSync(OUT, { recursive: true });
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 2,
    locale: lang === 'en' ? 'en-US' : 'de-DE',
  });
  await context.addCookies([{ name: '.AspNetCore.Culture', value: CULTURE[lang], url: BASE }]);
  const page = await context.newPage();
  await login(page);
  console.log(`[${lang}]`);

  if (STEPS.includes('main')) {
    await openQueue(page);
    await page.screenshot({ path: file(lang, 'nachkontrolle-queue'), clip: { x: 0, y: 0, width: 1440, height: 680 } });
    console.log('  ->', file(lang, 'nachkontrolle-queue'));

    await openReview(page, ROW_WITH_NUMBER);
    await page.screenshot({ path: file(lang, 'nachkontrolle-dialog') });
    console.log('  ->', file(lang, 'nachkontrolle-dialog'));

    await tall(page);
    await shoot(page.locator('#evidence'), file(lang, 'nachkontrolle-bildmuster'));
    await shoot(page.locator('#check-tabs'), file(lang, 'nachkontrolle-pruefergebnis'));
    await page.locator('#check-tabs .rz-tabview-nav li').nth(1).click();
    await settle(page, 800);
    await shoot(page.locator('#check-tabs'), file(lang, 'nachkontrolle-daten-klassen'));

    await page.locator('#reject-group .rz-dropdown').click();
    await page.locator('.rz-dropdown-item', { hasText: TEXT[lang].template }).click();
    await settle(page, 800);
    await page.fill('#driver-message', TEXT[lang].message);
    await page.evaluate(() => document.activeElement?.blur());
    await settle(page, 800);
    await shoot(page.locator('#decision'), file(lang, 'nachkontrolle-entscheidung'));
  }

  if (STEPS.includes('first')) {
    await openReview(page, ROW_FIRST_CHECK);
    await tall(page);
    await shoot(page.locator('#license-number'), file(lang, 'nachkontrolle-fs-erste-kontrolle'));
  }

  if (STEPS.includes('differs')) {
    await openReview(page, ROW_WITH_NUMBER);
    await tall(page);
    await shoot(page.locator('#license-number'), file(lang, 'nachkontrolle-fs-abweichend'));
  }

  await context.close();
}
await browser.close();
console.log('done');
