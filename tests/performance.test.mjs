import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const pagePath = new URL('../src/app/page.js', import.meta.url);
const glassPath = new URL('../src/components/GlassRefraction.js', import.meta.url);
const windowPath = new URL('../src/components/Window.js', import.meta.url);
const stylesPath = new URL('../src/app/globals.css', import.meta.url);

test('loads unopened desktop applications on demand', async () => {
  const page = await readFile(pagePath, 'utf8');

  assert.match(page, /import dynamic from 'next\/dynamic'/);
  assert.equal(page.match(/dynamic\(\(\) => import\(/g)?.length, 6);
  assert.doesNotMatch(page, /import .* from '@\/components\/apps\//);
  assert.match(page, /function AppLoading\(\)/);
  assert.doesNotMatch(
    page,
    /AboutMe|ProjectsFolder|DeveloperTerminal|StageAudio|case-study-/,
  );
});

test('generates large liquid-glass maps at a lower internal resolution', async () => {
  const glass = await readFile(glassPath, 'utf8');

  assert.match(glass, /const resolution = width \* height > 300_000 \? 0\.5 : 1/);
  assert.match(glass, /canvas\.width = mapWidth/);
  assert.match(glass, /canvas\.height = mapHeight/);
  assert.match(glass, /width=\{mw\} height=\{mh\}/);
});

test('uses compositor-friendly ambient gradients instead of large blur filters', async () => {
  const styles = await readFile(stylesPath, 'utf8');
  const ambientStyles = styles.match(/\.ambient-light \{([\s\S]*?)\n\}/)?.[1] ?? '';

  assert.doesNotMatch(ambientStyles, /filter:\s*blur/);
  assert.match(styles, /\.light-1[\s\S]*?radial-gradient/);
  assert.match(styles, /\.light-2[\s\S]*?radial-gradient/);
});

test('rebuilds window refraction once after resizing instead of on every mousemove', async () => {
  const windowSource = await readFile(windowPath, 'utf8');
  const dimensionsEffect = windowSource.match(
    /useEffect\(\(\) => \{[\s\S]*?setWindowDimensions[\s\S]*?\}, \[size, isMaximized(?:, isResizing)?\]\)/,
  )?.[0] ?? '';

  assert.match(dimensionsEffect, /if \(isResizing\) return/);
  assert.match(dimensionsEffect, /\[size, isMaximized, isResizing\]/);
});
