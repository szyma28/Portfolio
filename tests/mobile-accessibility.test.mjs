import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const windowPath = new URL('../src/components/Window.js', import.meta.url);
const desktopGridPath = new URL('../src/components/DesktopGrid.js', import.meta.url);
const dockPath = new URL('../src/components/Dock.js', import.meta.url);
const notesPath = new URL('../src/components/apps/NotesApp.js', import.meta.url);
const miribethPath = new URL('../src/components/apps/MiribethCaseStudy.js', import.meta.url);
const serceSyncPath = new URL(
  '../src/components/apps/sercesync/SerceSyncCaseStudy.js',
  import.meta.url,
);
const globalStylesPath = new URL('../src/app/globals.css', import.meta.url);
const miribethStylesPath = new URL(
  '../src/components/apps/MiribethCaseStudy.module.css',
  import.meta.url,
);
const serceSyncStylesPath = new URL(
  '../src/components/apps/sercesync/SerceSyncCaseStudy.module.css',
  import.meta.url,
);

test('keeps windows and desktop projects usable on narrow touch screens', async () => {
  const [windowSource, desktopGrid, styles] = await Promise.all([
    readFile(windowPath, 'utf8'),
    readFile(desktopGridPath, 'utf8'),
    readFile(globalStylesPath, 'utf8'),
  ]);

  assert.match(windowSource, /function usesMobileWindowLayout\(\)/);
  assert.match(windowSource, /targetLeft = MOBILE_INSET/);
  assert.match(windowSource, /targetTop = MOBILE_INSET/);
  assert.match(windowSource, /role="dialog"/);
  assert.match(windowSource, /aria-label=\{`Close \$\{title\}`\}/);

  assert.match(desktopGrid, /usesMobileLayout/);
  assert.match(desktopGrid, /usesMobileLayout \? undefined : app\.position/);
  assert.match(desktopGrid, /usesCoarsePointer \|\| usesMobileLayout/);
  assert.match(styles, /\.desktop-icons-layer[\s\S]*?grid-template-columns:\s*repeat\(2/);
});

test('fits every dock destination on mobile without changing desktop sizing', async () => {
  const [
    dock,
    notes,
    miribeth,
    serceSync,
    styles,
    miribethStyles,
    serceSyncStyles,
  ] = await Promise.all([
    readFile(dockPath, 'utf8'),
    readFile(notesPath, 'utf8'),
    readFile(miribethPath, 'utf8'),
    readFile(serceSyncPath, 'utf8'),
    readFile(globalStylesPath, 'utf8'),
    readFile(miribethStylesPath, 'utf8'),
    readFile(serceSyncStylesPath, 'utf8'),
  ]);

  assert.match(dock, /className="dock-scroll"/);
  assert.match(dock, /role="navigation" aria-label="Portfolio dock"/);
  assert.match(styles, /\.dock-scroll[\s\S]*?overflow-x:\s*hidden/);
  assert.match(styles, /\.dock-app[\s\S]*?min-width:\s*24px[\s\S]*?max-width:\s*40px/);
  assert.match(styles, /\.dock-divider\s*\{[\s\S]*?display:\s*none/);
  assert.match(styles, /\.window-btn[\s\S]*?width:\s*44px[\s\S]*?height:\s*44px/);
  assert.match(styles, /\.notes-folder[\s\S]*?min-height:\s*44px/);
  assert.match(miribethStyles, /\.navLink[\s\S]*?min-height:\s*44px/);
  assert.match(serceSyncStyles, /\.navLink[\s\S]*?min-height:\s*44px/);
  assert.match(notes, /aria-label="About Me sections"/);
  assert.match(miribeth, /aria-current=\{activeSection === item\.id \? 'location'/);
  assert.match(serceSync, /aria-current=\{activeSection === item\.id \? 'location'/);
  assert.match(dock, /useReducedMotion/);
});

test('uses the portrait focal point for mobile wallpaper and refraction layers', async () => {
  const styles = await readFile(globalStylesPath, 'utf8');
  const [page, windowSource, dock] = await Promise.all([
    readFile(new URL('../src/app/page.js', import.meta.url), 'utf8'),
    readFile(windowPath, 'utf8'),
    readFile(dockPath, 'utf8'),
  ]);

  assert.match(
    styles,
    /@media \(max-width:\s*700px\)[\s\S]*?\.wallpaper,\s*[\r\n]+\s*\.refraction-wallpaper\s*\{[\s\S]*?background-position:\s*69% center;/,
  );
  assert.doesNotMatch(page, /className="wallpaper[^"]*bg-center/);
  assert.doesNotMatch(windowSource, /className="refraction-wallpaper[^"]*bg-center/);
  assert.doesNotMatch(dock, /className="refraction-wallpaper[^"]*bg-center/);
});

test('keeps the dock, desktop icons and window controls usable on iPad', async () => {
  const [page, windowSource, desktopGrid, dock, styles] = await Promise.all([
    readFile(new URL('../src/app/page.js', import.meta.url), 'utf8'),
    readFile(windowPath, 'utf8'),
    readFile(desktopGridPath, 'utf8'),
    readFile(dockPath, 'utf8'),
    readFile(globalStylesPath, 'utf8'),
  ]);

  assert.doesNotMatch(page, /\bh-screen\b/);
  assert.match(styles, /\.desktop-compositor\s*\{[\s\S]*?height:\s*100dvh/);
  assert.match(styles, /\.desktop-icon\s*\{[\s\S]*?position:\s*absolute/);
  assert.match(
    styles,
    /@media \(min-width:\s*701px\) and \(max-width:\s*1366px\) and \(pointer:\s*coarse\)[\s\S]*?\.dock-container-wrapper[\s\S]*?env\(safe-area-inset-bottom\)/,
  );
  assert.match(
    styles,
    /@media \(min-width:\s*701px\) and \(max-width:\s*900px\) and \(pointer:\s*coarse\)[\s\S]*?\.desktop-icons-layer[\s\S]*?grid-template-columns:\s*repeat\(2/,
  );
  assert.match(
    styles,
    /@media \(min-width:\s*701px\) and \(max-width:\s*900px\) and \(pointer:\s*coarse\)[\s\S]*?\.desktop-icon\s*\{[\s\S]*?position:\s*relative/,
  );
  assert.match(styles, /\.window-btn[\s\S]*?width:\s*44px[\s\S]*?height:\s*44px/);
  assert.match(desktopGrid, /\(max-width: 900px\) and \(pointer: coarse\)/);
  assert.match(dock, /height:\s*'100dvh'/);
  assert.match(windowSource, /height:\s*'100dvh'/);
});
