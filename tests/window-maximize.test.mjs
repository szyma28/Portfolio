import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const windowPath = new URL('../src/components/Window.js', import.meta.url);

test('double-clicking the title bar toggles an inset maximized window above the dock', async () => {
  const source = await readFile(windowPath, 'utf8');

  assert.match(source, /const handleTitleBarDoubleClick = \(event\) =>/);
  assert.match(source, /event\.target\.closest\('\.window-btn'\)/);
  assert.match(source, /onDoubleClick=\{handleTitleBarDoubleClick\}/);
  assert.match(source, /left:\s*MAXIMIZED_INSET/);
  assert.match(source, /top:\s*MAXIMIZED_INSET/);
  assert.match(source, /right:\s*MAXIMIZED_INSET/);
  assert.match(source, /bottom:\s*MAXIMIZED_BOTTOM_GAP/);
  assert.match(source, /width:\s*`calc\(100% - \$\{MAXIMIZED_INSET \* 2\}px\)`/);
  assert.match(source, /height:\s*`calc\(100% - \$\{MAXIMIZED_INSET \+ MAXIMIZED_BOTTOM_GAP\}px\)`/);
  assert.doesNotMatch(source, /height:\s*'100%'/);
});

test('animates window opening and maximize layout changes without affecting dragging', async () => {
  const source = await readFile(windowPath, 'utf8');

  assert.match(source, /\blayout\b/);
  assert.match(source, /layoutDependency=\{isMaximized\}/);
  assert.match(source, /initial=\{prefersReducedMotion \? false : \{\s*opacity:\s*0,\s*scale:\s*0\.97,\s*y:\s*8\s*\}\}/);
  assert.match(source, /animate=\{\{\s*opacity:\s*1,\s*scale:\s*1,\s*y:\s*0\s*\}\}/);
  assert.match(source, /prefersReducedMotion\s*\?\s*\{\s*duration:\s*0\s*\}/);
  assert.match(source, /layout:\s*\{\s*duration:\s*0\.46,\s*ease:\s*\[0\.22,\s*1,\s*0\.36,\s*1\]/);
});
