import { test } from 'node:test';
import assert from 'node:assert';
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';

const ROOT = process.cwd();

function read(rel) {
  return readFileSync(rel, 'utf8');
}

// Resolve relative to project root (tests run from root via `node --test tests/`)
function projectPath(rel) {
  return new URL(`../${rel}`, import.meta.url).pathname;
}

test('docs folder exists and contains 4 manual docs', () => {
  const docsDir = projectPath('docs');
  const files = readdirSync(docsDir).sort();
  assert.ok(files.includes('setup.md'), 'docs/setup.md missing');
  assert.ok(files.includes('note-drafting.md'), 'docs/note-drafting.md missing');
  assert.ok(files.includes('reports-and-schedules.md'), 'docs/reports-and-schedules.md missing');
  assert.ok(files.includes('templates.md'), 'docs/templates.md missing');
});

test('combined docs word count is at least 3000', () => {
  const docs = ['setup.md', 'note-drafting.md', 'reports-and-schedules.md', 'templates.md']
    .map(f => read(projectPath(`docs/${f}`)));
  const text = docs.join(' ');
  const words = text.split(/\s+/).filter(w => w.length > 0);
  assert.ok(words.length >= 3000, `expected >= 3000 words, got ${words.length}`);
});

test('every docs internal link resolves to an existing file', () => {
  const linkRe = /\[([^\]]*)\]\(([^)]+)\)/g;
  const docs = ['setup.md', 'note-drafting.md', 'reports-and-schedules.md', 'templates.md'];
  for (const f of docs) {
    const docPath = projectPath(`docs/${f}`);
    const docDir = dirname(docPath);
    const content = read(docPath);
    let m;
    while ((m = linkRe.exec(content)) !== null) {
      const target = m[2];
      if (target.startsWith('http')) continue; // external links OK
      if (target.startsWith('#')) continue;    // anchor links OK
      const resolved = resolve(docDir, target);
      assert.ok(existsSync(resolved), `broken link in ${f}: ${target} -> ${resolved}`);
    }
  }
});

test('site folder contains index and 4 content pages', () => {
  const siteDir = projectPath('site');
  const files = readdirSync(siteDir).sort();
  assert.ok(files.includes('index.html'), 'site/index.html missing');
  assert.ok(files.includes('setup.html'), 'site/setup.html missing');
  assert.ok(files.includes('note-drafting.html'), 'site/note-drafting.html missing');
  assert.ok(files.includes('reports-and-schedules.html'), 'site/reports-and-schedules.html missing');
  assert.ok(files.includes('templates.html'), 'site/templates.html missing');
});

test('site pages link to each other (local links)', () => {
  const pages = ['index.html', 'setup.html', 'note-drafting.html', 'reports-and-schedules.html', 'templates.html'];
  for (const p of pages) {
    const content = read(projectPath(`site/${p}`));
    for (const other of pages) {
      if (other === p) continue;
      assert.ok(content.includes(`href="${other}"`), `${p} does not link to ${other}`);
    }
  }
});

test('README has a Usage section with copy-paste commands', () => {
  const readme = read(projectPath('README.md'));
  assert.ok(/^## Usage$/m.test(readme), 'README missing "## Usage" section');
  assert.ok(/open site\/index\.html/m.test(readme) || /cat docs\/setup\.md/m.test(readme),
    'README missing copy-paste commands');
});

test('LICENSE has exact copyright line', () => {
  const license = read(projectPath('LICENSE'));
  assert.ok(license.includes('Copyright (c) 2026 Asdale Dynamics, LLC'),
    'LICENSE missing exact copyright line');
});

test('README credits Asdale Dynamics, LLC', () => {
  const readme = read(projectPath('README.md'));
  assert.ok(readme.includes('Asdale Dynamics, LLC'), 'README does not credit Asdale Dynamics, LLC');
});

test('no stubs, TODOs, or placeholder content in docs or site', () => {
  const files = [];
  for (const dir of ['docs', 'site']) {
    for (const f of readdirSync(projectPath(dir))) {
      files.push(`${dir}/${f}`);
    }
  }
  files.push('README.md');
  for (const rel of files) {
    const content = read(projectPath(rel));
    assert.ok(!/(Lorem ipsum|XXX|TODO:|FIXME:|\[ *PLACEHOLDER *\]|PLACEHOLDER:|stub:|stub function)/.test(content),
      `${rel} contains stub/placeholder/TODO content`);
  }
});

test('idea.md has a VERDICT line', () => {
  const idea = read(projectPath('idea.md'));
  assert.ok(/^VERDICT: BUILD$/m.test(idea), 'idea.md missing VERDICT: BUILD');
});
