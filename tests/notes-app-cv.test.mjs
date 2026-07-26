import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const notesPath = new URL('../src/components/apps/NotesApp.js', import.meta.url);

test('Notes uses current, CV-backed profile and experience details', async () => {
  const notes = await readFile(notesPath, 'utf8');

  assert.match(notes, /About me and this website/);
  assert.match(notes, /Things I Can Do/);
  assert.match(notes, /The idea behind this site is to fill up the desktop space/);
  assert.match(notes, /My interests outside of software engineering/);
  assert.match(notes, /First-Class BSc/);
  assert.match(notes, /Software Engineering for Business/);
  assert.match(notes, /TypeScript, JavaScript, Dart, Java, Python, SQL and HTML\/CSS/);
  assert.match(notes, /Route 53, CloudFront, S3, API Gateway, Lambda, DynamoDB and SES/);
  assert.match(notes, /Jest, Supertest, Flutter Test and JUnit 5/);
  assert.match(notes, /OpenAI API, local LLMs, tool calling and structured outputs/);
  assert.match(notes, /101 passing tests/);
  assert.match(notes, /CeX Bristol/);
  assert.match(notes, /GoDaddy/);
  assert.match(notes, /AWS/);

  assert.doesNotMatch(notes, /<h2>Focus<\/h2>/);
  assert.doesNotMatch(notes, /Spotify stage visuals/i);
  assert.doesNotMatch(notes, /Aave Labs/i);
  assert.doesNotMatch(notes, /Freelance Creative Director/i);
});
