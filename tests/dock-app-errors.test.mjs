import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const dockPath = new URL('../src/components/Dock.js', import.meta.url);
const dialogPath = new URL('../src/components/AppErrorDialog.js', import.meta.url);

test('uses Lightroom in the dock with its catalogue-specific error', async () => {
  const [dock, dialog] = await Promise.all([
    readFile(dockPath, 'utf8'),
    readFile(dialogPath, 'utf8'),
  ]);

  assert.match(
    dock,
    /id: 'lightroom', title: 'Adobe Lightroom', icon: '\/assets\/icons\/lightroom\.png'/,
  );
  assert.match(dock, /\['vscode', 'figma', 'lightroom', 'affinity'\]/);
  assert.match(dialog, /lightroom:\s*\{/);
  assert.match(dialog, /title: 'Original File Missing'/);
  assert.match(
    dialog,
    /message: 'Lightroom remembers every adjustment you made\. It has simply forgotten where the actual photo is\.'/,
  );
  assert.match(dialog, /action: 'Locate It Again'/);
  assert.match(dialog, /icon: '\/assets\/icons\/lightroom\.png'/);
  assert.match(dialog, /const LIGHTROOM_DIALOG_STYLE = \{/);
  assert.match(dialog, /background:\s*'linear-gradient\(180deg, #2d3036 0%, #202227 100%\)'/);
  assert.match(dialog, /style=\{appId === 'lightroom' \? LIGHTROOM_DIALOG_STYLE : undefined\}/);
  assert.doesNotMatch(dock, /Adobe Photoshop|id: 'photoshop'/);
  assert.doesNotMatch(dialog, /photoshop:|Photoshop would now like/);
});
