import assert from 'node:assert/strict';
import { access, readFile } from 'node:fs/promises';
import test from 'node:test';

const pagePath = new URL('../src/app/page.js', import.meta.url);
const dockPath = new URL('../src/components/Dock.js', import.meta.url);
const appPath = new URL('../src/components/apps/PhotosApp.js', import.meta.url);
const stylesPath = new URL('../src/components/apps/PhotosApp.module.css', import.meta.url);

test('opens a caption-free personal photo stream from the Photos dock item', async () => {
  const [page, dock, app, styles] = await Promise.all([
    readFile(pagePath, 'utf8'),
    readFile(dockPath, 'utf8'),
    readFile(appPath, 'utf8'),
    readFile(stylesPath, 'utf8'),
  ]);

  assert.match(page, /const PhotosApp = dynamic\(\(\) => import\('@\/components\/apps\/PhotosApp'\)/);
  assert.match(page, /photos: 'Photos'/);
  assert.match(page, /case 'photos':\s*return <PhotosApp \/>;/);
  assert.match(dock, /item\.id === 'photos'[\s\S]*?onOpenApp\('photos'\)/);

  const photoPaths = Array.from(
    app.matchAll(/src: '(\/assets\/photos\/[^']+\.webp)'/g),
    ([, photoPath]) => photoPath,
  );

  assert.equal(photoPaths.length, 21);
  assert.match(app, /src: '\/assets\/photos\/eryk-mirror\.webp'/);
  assert.doesNotMatch(app, /src: '\/assets\/photos\/photo-13\.webp'/);
  assert.match(app, /data-columns=\{row\.length\}/);
  assert.match(
    app,
  /Some stills from my life - of me, most probably of my lovely girlfriend, places I've ate good food at, places I've traveled to, maybe some things I found funny, maybe just some things I've wanted to take a picture of\./,
  );
  assert.match(styles, /\.row\[data-columns='1'\]/);
  assert.match(styles, /\.row\[data-columns='2'\]/);
  assert.doesNotMatch(app, /figcaption|description/);

  await Promise.all(
    photoPaths.map((photoPath) => (
      access(new URL(`../public${photoPath}`, import.meta.url))
    )),
  );
});
