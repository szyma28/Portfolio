import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const pagePath = new URL('../src/app/page.js', import.meta.url);
const componentPath = new URL('../src/components/apps/sercesync/SerceSyncCaseStudy.js', import.meta.url);

test('wires SerceSync into the desktop as a large case study window', async () => {
  const source = await readFile(pagePath, 'utf8');

  assert.match(source, /SerceSyncCaseStudy/);
  assert.match(source, /sercesync: 'SerceSync - Case Study'/);
  assert.match(source, /id: 'sercesync', title: 'SerceSync', icon: '\/assets\/projects\/sercesync\/logo\.png'/);
  assert.match(source, /case 'sercesync':\s*return <SerceSyncCaseStudy \/>;/);
  assert.match(source, /id === 'miribeth' \|\| id === 'sercesync'/);
});

test('SerceSync case study follows the cleaned Miribeth case study shape', async () => {
  const source = await readFile(componentPath, 'utf8');

  [
    'overview',
    'challenge',
    'contribution',
    'product-experience',
    'technical-delivery',
    'results',
  ].forEach((id) => {
    assert.match(source, new RegExp(`<section id="${id}"`), `${id} section should exist`);
  });

  assert.equal(source.split('<hr className={styles.sectionDivider} />').length - 1, 5);

  [
    '/assets/projects/sercesync/logo.png',
    '/assets/projects/sercesync/mobile-login.png',
    '/assets/projects/sercesync/mobile-handover.png',
    '/assets/projects/sercesync/mobile-workspace.png',
    '/assets/projects/sercesync/manager-dashboard-live.png',
    '/assets/projects/sercesync/manager-reporting.png',
  ].forEach((assetPath) => {
    assert.match(source, new RegExp(assetPath.replaceAll('/', '\\/').replaceAll('.', '\\.')));
  });

  assert.match(source, /101 verified tests/);
  assert.match(source, /What I Delivered/);
  assert.match(source, /text-only notes and incidents/);
  assert.match(source, /not a clinical product/);
});
