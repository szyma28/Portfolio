import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const pagePath = new URL('../src/app/page.js', import.meta.url);
const desktopGridPath = new URL('../src/components/DesktopGrid.js', import.meta.url);

test('does not expose the removed experiments app on the desktop', async () => {
  const source = await readFile(pagePath, 'utf8');

  assert.doesNotMatch(source, /ExperimentsApp|id: 'experiments'|experiments\.png/);
});

test('scatters desktop projects through the middle instead of stacking them on the right', async () => {
  const [page, desktopGrid] = await Promise.all([
    readFile(pagePath, 'utf8'),
    readFile(desktopGridPath, 'utf8'),
  ]);

  assert.match(page, /position: \{ left: '38%', top: '28%' \}/);
  assert.match(page, /position: \{ left: '50%', top: '36%' \}/);
  assert.match(page, /position: \{ left: '42%', top: '48%' \}/);
  assert.match(desktopGrid, /style=\{usesMobileLayout \? undefined : app\.position\}/);
  assert.match(desktopGrid, /app\.iconStyle === 'thumbnail'/);
  assert.match(desktopGrid, /className="desktop-icons-layer absolute inset-0"/);
  assert.doesNotMatch(desktopGrid, /right-6 top-10 flex flex-col/);
});
