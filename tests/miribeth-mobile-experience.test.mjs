import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const componentPath = new URL('../src/components/apps/MiribethCaseStudy.js', import.meta.url);

test('shows the implemented mobile experience before the AWS website section', async () => {
  const source = await readFile(componentPath, 'utf8');
  const mobileSection = source.indexOf('<section id="mobile-experience"');
  const awsSection = source.indexOf('<section id="aws-website"');

  assert.notEqual(mobileSection, -1, 'mobile experience section should exist');
  assert.ok(mobileSection < awsSection, 'mobile experience should appear before the AWS website');
  assert.match(source, /The Mobile Experience/);
  assert.match(source, /<video[\s\S]*?src="\/assets\/projects\/miribeth\/app-onboarding\.mp4"/);
  assert.match(source, /<video[\s\S]*?autoPlay[\s\S]*?muted[\s\S]*?loop[\s\S]*?playsInline/);
  assert.match(source, /\/assets\/projects\/miribeth\/app-login-device\.png/);
  assert.equal(source.match(/styles\.mobileDeviceFrame/g)?.length, 2);
  assert.doesNotMatch(source, /id="reflection"|label: 'Reflection'/);
});

test('links to Miribeth from the opening paragraph', async () => {
  const source = await readFile(componentPath, 'utf8');

  assert.match(
    source,
    /href="https:\/\/www\.miribeth\.com"[\s\S]*?className=\{styles\.inlineLink\}[\s\S]*?Visit Miribeth\.com/,
  );
  assert.equal(source.match(/href="https:\/\/www\.miribeth\.com"/g)?.length, 1);
  assert.doesNotMatch(source, /styles\.heroImageLink/);
});
