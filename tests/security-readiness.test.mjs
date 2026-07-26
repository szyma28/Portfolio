import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const configPath = new URL('../next.config.mjs', import.meta.url);
const layoutPath = new URL('../src/app/layout.js', import.meta.url);
const iframePath = new URL(
  '../src/components/apps/ContactExperimentBrowser.js',
  import.meta.url,
);
const contactBundlePath = new URL(
  '../public/contact/assets/index-D8q4fAPT.js',
  import.meta.url,
);

test('applies a restrictive browser security policy to every response', async () => {
  const config = await readFile(configPath, 'utf8');

  [
    "default-src 'self'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'self'",
    'Content-Security-Policy',
    'Strict-Transport-Security',
    'X-Content-Type-Options',
    'Referrer-Policy',
    'Permissions-Policy',
    'Cross-Origin-Opener-Policy',
  ].forEach((policy) => assert.match(config, new RegExp(policy.replaceAll('?', '\\?'))));

  assert.match(config, /poweredByHeader:\s*false/);
  assert.match(config, /productionBrowserSourceMaps:\s*false/);
});

test('does not load remote development tooling', async () => {
  const layout = await readFile(layoutPath, 'utf8');
  const config = await readFile(configPath, 'utf8');

  assert.doesNotMatch(layout, /unpkg\.com|next\/script/);
  assert.doesNotMatch(config, /unpkg\.com/);
});

test('isolates the local contact-page experiment and does not ship telemetry', async () => {
  const [iframe, bundle] = await Promise.all([
    readFile(iframePath, 'utf8'),
    readFile(contactBundlePath, 'utf8'),
  ]);

  assert.match(iframe, /sandbox="allow-scripts allow-same-origin"/);
  assert.match(iframe, /referrerPolicy="no-referrer"/);
  assert.doesNotMatch(bundle, /api\/telemetry|samplingRate|sendBeacon/);
});
