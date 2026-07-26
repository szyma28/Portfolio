import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const stylesheets = [
  new URL('../src/components/apps/MiribethCaseStudy.module.css', import.meta.url),
  new URL('../src/components/apps/sercesync/SerceSyncCaseStudy.module.css', import.meta.url),
];

test('centers both case studies and uses more fullscreen width', async () => {
  const sources = await Promise.all(stylesheets.map((stylesheet) => readFile(stylesheet, 'utf8')));

  sources.forEach((source) => {
    const contentArea = source.match(/\.contentArea \{([\s\S]*?)\n\}/)?.[1] ?? '';

    assert.match(contentArea, /max-width:\s*1100px/);
    assert.match(contentArea, /margin-inline:\s*auto/);
  });
});
