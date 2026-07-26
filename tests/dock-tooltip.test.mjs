import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const stylesPath = new URL('../src/app/globals.css', import.meta.url);
const dockPath = new URL('../src/components/Dock.js', import.meta.url);

test('renders dock labels as rounded refracting glass capsules', async () => {
  const [styles, dock] = await Promise.all([
    readFile(stylesPath, 'utf8'),
    readFile(dockPath, 'utf8'),
  ]);
  const tooltipStyles = styles.match(/\.dock-tooltip \{([\s\S]*?)\n\}/)?.[1] ?? '';
  const tooltipComponent = dock.match(/function DockTooltip[\s\S]*?export default function Dock/)?.[0] ?? '';

  assert.match(tooltipStyles, /border-radius:\s*999px/);
  assert.doesNotMatch(tooltipStyles, /backdrop-filter/);
  assert.match(dock, /filterId="dock-tooltip-filter"/);
  assert.match(tooltipComponent, /className="dock-tooltip-live-backdrop"/);
  assert.match(tooltipComponent, /backdropFilter:\s*'url\(#dock-tooltip-filter\)/);
  assert.match(tooltipComponent, /WebkitBackdropFilter:\s*'blur\(/);
  assert.doesNotMatch(tooltipComponent, /className="refraction-wallpaper/);
  assert.match(dock, /left:\s*placement\.left\s*-\s*placement\.width\s*\/\s*2/);
  assert.match(dock, /onClick=\{\(event\) => \{[\s\S]*?setActiveTooltip\(null\)/);
  assert.match(dock, /onPointerLeave=\{\(\) => setActiveTooltip\(null\)\}/);
  assert.doesNotMatch(dock, /event\.currentTarget !== document\.activeElement/);
});
