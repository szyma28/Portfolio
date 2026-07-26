import assert from 'node:assert/strict';
import { access, readFile, readdir } from 'node:fs/promises';
import test from 'node:test';

const pagePath = new URL('../src/app/page.js', import.meta.url);
const browserPath = new URL('../src/components/apps/ContactExperimentBrowser.js', import.meta.url);
const contactPagePath = new URL('../public/contact/index.html', import.meta.url);
const contactMobileStylesPath = new URL('../public/contact/mobile.css', import.meta.url);

test('opens Contact Page from the desktop in a Safari-style window', async () => {
  const page = await readFile(pagePath, 'utf8');

  assert.match(page, /ContactExperimentBrowser/);
  assert.match(page, /id: 'contact-experiment', title: 'Contact Page'/);
  assert.match(
    page,
    /id: 'contact-experiment', title: 'Contact Page', icon: '\/assets\/icons\/contact-page-preview\.png'/,
  );
  assert.match(page, /id: 'contact-experiment'[\s\S]*?iconStyle: 'thumbnail'/);
  assert.match(page, /case 'contact-experiment':\s*return <ContactExperimentBrowser \/>;/);
  assert.match(page, /id === 'contact-experiment'/);
});

test('renders the packaged experiment as a local webpage with browser controls', async () => {
  const browser = await readFile(browserPath, 'utf8');

  assert.match(browser, /aria-label="Contact Page browser"/);
  assert.match(browser, /Contact Page/);
  assert.match(browser, /localhost\/contact/);
  assert.match(browser, /src="\/contact\/index\.html"/);
  assert.doesNotMatch(browser, /experiments/);
  assert.match(browser, /title="Reload Contact Page"/);
  assert.match(browser, /contact-browser-history/);
  assert.match(browser, /contact-browser-address/);

  await access(contactPagePath);
});

test('keeps the revealed contact card compact inside the browser viewport', async () => {
  const assetsDirectory = new URL('../public/contact/assets/', import.meta.url);
  const assets = await readdir(assetsDirectory);
  const stylesheetName = assets.find((name) => name.endsWith('.css'));

  assert.ok(stylesheetName, 'packaged experiment stylesheet should exist');

  const stylesheet = await readFile(new URL(stylesheetName, assetsDirectory), 'utf8');

  assert.match(stylesheet, /width:min\(60vw,620px\)/);
});

test('widens the embedded Contact Page for narrow mobile windows', async () => {
  const [page, mobileStyles] = await Promise.all([
    readFile(contactPagePath, 'utf8'),
    readFile(contactMobileStylesPath, 'utf8'),
  ]);

  assert.match(page, /href="\/contact\/mobile\.css"/);
  assert.match(mobileStyles, /body\s*\{[\s\S]*?min-width:\s*0;/);
  assert.match(mobileStyles, /\.contact-card-scene\s*\{[\s\S]*?padding:\s*12px;/);
  assert.match(
    mobileStyles,
    /\.contact-card\s*\{[\s\S]*?width:\s*calc\(100vw - 24px\);/,
  );
  assert.match(
    mobileStyles,
    /@media \(max-width:\s*340px\)[\s\S]*?\.contact-title\s*\{[\s\S]*?font-size:/,
  );
});
