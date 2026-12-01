import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';

// Screenshots for Companies/company-edit-platform*: the "Platform" tab of a subsidiary and its check criteria
// with own values and a calculated preview. Nothing is saved; the page is left with unsaved changes.
// Needs the local AdminPanel from tools/README.md with the subsidiary "TEST GmbH" and the sample reviews
// (section "Nachkontrolle") so the preview has checks to recalculate.
//
// Afterwards scale to the width of the other company images: sips --resampleWidth 1296 docs/Companies/images/company-edit-platform*.png docs/Companies/images/company-edit-criteria*.png
const BASE = process.env.BASE || 'http://localhost:5001';
const EMAIL = process.env.EMAIL;
const PW = process.env.PW;
const OUT = process.env.OUT || '../../docs/Companies/images';
const LANGS = (process.env.LANGS || 'de,en').split(',');
const COMPANY = process.env.COMPANY || 'TEST GmbH';

if (!EMAIL || !PW) throw new Error('EMAIL and PW of the fictional admin account are required');

const CULTURE = { de: 'c=de-DE|uic=de-DE', en: 'c=en-US|uic=en-US' };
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

async function switchCompany(page) {
  await page.locator('[role="button"]').filter({ has: page.locator('.rzi', { hasText: 'apartment' }) }).first().click();
  const tree = page.locator('.rz-dialog .rz-tree');
  await tree.waitFor();
  const item = tree.locator('.rz-treenode-label', { hasText: COMPANY });
  if (!(await item.isVisible())) await tree.locator('.rz-tree-toggler').first().click();
  await item.click();
  await settle(page);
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

  await switchCompany(page);
  await page.goto(`${BASE}/company`, { waitUntil: 'networkidle' });
  await settle(page);
  await page.locator('.rz-tabview-nav li').nth(-1).click();
  await page.setViewportSize({ width: 1440, height: 3000 });
  await settle(page, 1000);
  await dropNotifications(page);
  const panel = page.locator('.rz-tabview-panel:visible').first();
  await panel.screenshot({ path: file(lang, 'company-edit-platform') });
  console.log('  ->', file(lang, 'company-edit-platform'));

  await page.locator('#inherit-auto-approve .rz-selectbutton .rz-button').nth(1).click();
  await page.locator('#inherit-factor-config .rz-selectbutton .rz-button').nth(1).click();
  await settle(page, 800);
  await page.locator('#criteria-preview').click();
  await page.locator('#criteria-preview-result').waitFor({ timeout: 30000 });
  await page.evaluate(() => document.activeElement?.blur());
  await page.mouse.move(0, 0);
  await settle(page, 800);
  await dropNotifications(page);
  await page.locator('#section-auto-check').screenshot({ path: file(lang, 'company-edit-criteria') });
  console.log('  ->', file(lang, 'company-edit-criteria'));

  await context.close();
}
await browser.close();
console.log('done');
