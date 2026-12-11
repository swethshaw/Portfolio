// The rules that can be checked without a browser: form validation, the robot trap, the project filter and content.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { existsSync } from 'node:fs';
import { looksAutomated, validate } from '../../src/lib/contact.ts';
import { announce, matches } from '../../src/lib/filter.ts';
import { caseStudies, projects } from '../../src/content/projects.ts';
import { capabilities } from '../../src/content/capabilities.ts';

const good = { name: 'Test Person', email: 'test@example.com', message: 'Hello, this is a test.' };

test('a complete message has no errors', () => assert.deepEqual(validate(good), {}));

test('each empty field is reported', () => assert.deepEqual(Object.keys(validate({ name: ' ', email: '', message: '' })), ['name', 'email', 'message']));

test('malformed email addresses are refused', () => {
  for (const email of ['a', 'a@', 'a@b', '@b.com', 'a b@c.com', 'a@b.c', 'a@@b.com']) assert.ok(validate({ ...good, email }).email, email);
});

test('ordinary email addresses are accepted', () => {
  for (const email of ['a@b.co', 'first.last+tag@sub.example.com', ' spaced@example.com ']) assert.equal(validate({ ...good, email }).email, undefined, email);
});

test('messages have a minimum and maximum length', () => {
  assert.ok(validate({ ...good, message: 'Hi' }).message);
  assert.ok(validate({ ...good, message: 'x'.repeat(3001) }).message);
});

test('a filled trap or an instant submission looks automated', () => {
  assert.equal(looksAutomated('', 10), false);
  assert.equal(looksAutomated('spam', 10), true);
  assert.equal(looksAutomated('', 0.5), true);
});

test('the filter matches categories', () => {
  assert.equal(matches('All', []), true);
  assert.equal(matches('Mobile', ['Mobile']), true);
  assert.equal(matches('Mobile', ['Cloud', 'DevOps']), false);
});

test('the filter announcement reads correctly', () => {
  assert.equal(announce('All', 7), 'Showing all 7 projects');
  assert.equal(announce('Mobile', 1), 'Showing 1 project in Mobile');
});

test('project addresses are unique', () => assert.equal(new Set(projects.map((p) => p.slug)).size, projects.length));

test('a project without a source link explains why', () => {
  for (const p of projects) assert.ok(p.repository || p.repositoryNote, p.name);
});

test('every screenshot named in the content exists', () => {
  for (const p of projects) for (const v of [p.visual, ...(p.caseStudy?.gallery ?? [])]) if (v.kind === 'screenshot') assert.ok(existsSync(new URL(`../../src/assets/shots/${v.file}.png`, import.meta.url)), v.file);
});

test('every capability points to a real case study', () => {
  for (const c of capabilities) if (c.proof) assert.ok(caseStudies.some((p) => p.slug === c.proof!.project), c.title);
});
