import assert from 'node:assert/strict';
import { access, readFile } from 'node:fs/promises';
import test from 'node:test';

const pagePath = new URL('../src/app/page.js', import.meta.url);
const gamePath = new URL('../src/components/apps/SnakeGame.js', import.meta.url);
const stylesPath = new URL('../src/components/apps/SnakeGame.module.css', import.meta.url);
const iconPath = new URL('../public/assets/icons/snake-macos.png', import.meta.url);

test('opens Snake from a supplied desktop icon', async () => {
  const page = await readFile(pagePath, 'utf8');

  assert.match(page, /SnakeGame/);
  assert.match(page, /id: 'snake', title: 'Snake'/);
  assert.match(
    page,
    /id: 'snake', title: 'Snake', icon: '\/assets\/icons\/snake-macos\.png'/,
  );
  assert.match(page, /case 'snake':\s*return <SnakeGame \/>;/);
  await access(iconPath);
});

test('provides a playable keyboard and touchscreen Snake loop', async () => {
  const [game, styles] = await Promise.all([
    readFile(gamePath, 'utf8'),
    readFile(stylesPath, 'utf8'),
  ]);

  assert.match(game, /<canvas/);
  assert.match(game, /ArrowUp/);
  assert.match(game, /ArrowDown/);
  assert.match(game, /ArrowLeft/);
  assert.match(game, /ArrowRight/);
  assert.match(game, /visibilitychange/);
  assert.match(game, /localStorage/);
  assert.match(game, /Game over/);
  assert.match(game, /aria-label="Snake game board"/);
  assert.match(game, /onPointerMove=\{handleSwipeMove\}/);
  assert.match(game, /onPointerUp=\{handleSwipeEnd\}/);
  assert.match(game, /setPointerCapture/);
  assert.match(game, /aria-label="Snake controls"/);
  assert.match(game, /aria-label=\{`Move \$\{name\}`\}/);
  assert.match(game, /onPointerDown=\{\(event\) => handleTouchDirection/);
  assert.match(game, /drawSnakeFace/);
  assert.match(game, /Snake Arcade/);
  assert.match(game, /focus\(\{ preventScroll: true \}\)/);
  assert.match(game, /previousSnakeRef/);
  assert.match(game, /requestAnimationFrame\(renderFrame\)/);
  assert.match(game, /devicePixelRatio/);
  assert.match(game, /imageSmoothingQuality = 'high'/);
  assert.match(game, /directionQueueRef/);
  assert.match(game, /directionQueueRef\.current\.push\(nextDirection\)/);
  assert.doesNotMatch(game, /directionLockedRef|queuedDirectionRef/);
  assert.doesNotMatch(game, /window\.setInterval/);
  assert.doesNotMatch(game, /~\/games|Arrow keys \/ WASD to move/);
  assert.match(styles, /--game-sky:/);
  assert.match(styles, /--game-violet:/);
  assert.match(
    styles,
    /width:\s*min\(100%, 468px, calc\(100vh - 216px\)\);/,
  );
  assert.match(styles, /\.gameOverlay\s*\{[\s\S]*?border-radius:\s*34px;/);
  assert.match(styles, /\.overlayCard\s*\{[\s\S]*?max-height:\s*calc\(100% - 36px\);/);
  assert.match(styles, /\.touchControls\s*\{[\s\S]*?display:\s*none;/);
  assert.match(styles, /grid-template-columns:\s*repeat\(4, 48px\);/);
  assert.match(styles, /\.touchControl\s*\{[\s\S]*?height:\s*48px;[\s\S]*?touch-action:\s*manipulation;/);
  assert.doesNotMatch(
    styles,
    /--snake-green|#74f5a6|#0d0e14|#1b1c25|SFMono-Regular/,
  );
});
