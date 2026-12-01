import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';

// The account must be a fictional person (see tools/README.md): its name shows in the header.
const BASE = process.env.BASE || 'http://localhost:5001';
const EMAIL = process.env.EMAIL;
const PW = process.env.PW;
const OUT = process.env.OUT || './out';
const ONLY = process.env.ONLY;          // optional: eine einzelne Route testen
const LANGS = (process.env.LANGS || 'de').split(',');

if (!EMAIL || !PW) throw new Error('EMAIL and PW of the fictional admin account are required');

// Route -> Screenshot-Name. fullPage, wartet auf Netzwerk-Ruhe + Render.
const ROUTES = [
  ['dashboard', 'dashboard'],
  ['user', 'user-list'],
  ['company', 'company-list'],
  ['reporting', 'reporting'],
  ['manual-checkup-required', 'nachkontrolle-queue'],
  ['invoices', 'invoices'],
  ['settings', 'settings'],
  ['admin/mail-oauth', 'mail-oauth'],
];

const CULTURE = { de: 'c=de-DE|uic=de-DE', en: 'c=en-US|uic=en-US' };

// The UI only accepts sessions from its own login form, not tokens from POST /api/auth.
async function login(page) {
  await page.goto(`${BASE}/login`, { waitUntil: 'networkidle' });
  await page.fill('input[name="Email"]', EMAIL);
  await page.fill('input[name="Password"]', PW);
  await page.click('button[type="submit"]');
  await page.waitForURL((url) => !url.pathname.startsWith('/login'), { timeout: 20000 });
}

const routes = ONLY ? ROUTES.filter(([p]) => p === ONLY) : ROUTES;

const browser = await chromium.launch();
for (const lang of LANGS) {
  mkdirSync(`${OUT}/${lang}`, { recursive: true });
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 2,
    locale: lang === 'en' ? 'en-US' : 'de-DE',
  });
  await context.addCookies([{
    name: '.AspNetCore.Culture', value: CULTURE[lang], url: BASE,
  }]);

  const page = await context.newPage();
  await login(page);
  for (const [route, name] of routes) {
    const url = `${BASE}/${route}`;
    try {
      await page.goto(url, { waitUntil: 'networkidle', timeout: 20000 });
      await page.waitForTimeout(2500); // Blazor/SignalR-Render abwarten
      await page.evaluate(() => document.querySelectorAll('.rz-notification').forEach((n) => n.remove()));
      const file = `${OUT}/${lang}/${name}.png`;
      await page.screenshot({ path: file, fullPage: true });
      console.log(`  [${lang}] ${route} -> ${file}`);
    } catch (e) {
      console.error(`  [${lang}] ${route} FEHLER: ${e.message}`);
    }
  }
  await context.close();
}
await browser.close();
console.log('fertig.');
