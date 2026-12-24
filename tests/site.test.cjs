/* Copyright © 2026 Frederick Bloom · Hanaden | SPDX-License-Identifier: AGPL-3.0-only */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const { join } = require('node:path');
const { tmpdir } = require('node:os');
const { execFileSync } = require('node:child_process');

function fixture(t) {
  const root = fs.mkdtempSync(join(tmpdir(), 'template review '));
  t.after(() => fs.rmSync(root, {recursive: true, force: true}));
  for (const item of ['build.cjs','check.cjs','content','docs','theme','site.toml','tools']) {
    fs.cpSync(item, join(root, item), {recursive: true});
  }
  const run = script => execFileSync(process.execPath, [script], {cwd: root, stdio: 'pipe'});
  const read = file => fs.readFileSync(join(root, file), 'utf8');
  return {root, run, read};
}

test('rebuild reproduces all committed pages and resolves local links', t => {
  const {root, run, read} = fixture(t);
  const snapshot = () => fs.readdirSync(join(root, 'docs/site'), {recursive: true})
    .filter(file => file.endsWith('.html')).sort().map(file => [file, read('docs/site/' + file)]);
  const expected = snapshot();
  run('build.cjs');
  assert.deepEqual(snapshot(), expected);
  run('check.cjs');
});

test('nested file discovery, removal and branding work without renderer edits', t => {
  const {root, run, read} = fixture(t);
  const dir = join(root, 'content/technical/project-core/api');
  fs.mkdirSync(dir, {recursive: true});
  fs.writeFileSync(join(dir,'ping.md'), '# Ping');
  fs.writeFileSync(join(root,'site.toml'), read('site.toml').replace('brand = "Hanaden"', 'brand = "Example"'));
  run('build.cjs');
  run('check.cjs');
  const page = 'docs/site/technical/project-core/api/ping.html';
  assert.match(read(page), /Ping · Example/);
  fs.unlinkSync(join(dir,'ping.md'));
  run('build.cjs');
  assert(!fs.existsSync(join(root,page)));
  run('check.cjs');
});

test('reject incomplete module coverage before replacing the site', t => {
  const {root, run, read} = fixture(t);
  const original = read('docs/site/index.html');
  fs.unlinkSync(join(root, 'content/business/project-core/modules/navigation.md'));
  assert.throws(() => run('build.cjs'), /Missing module/);
  assert.equal(read('docs/site/index.html'), original);
});

test('check rejects missing downloads', t => {
  const {root,run} = fixture(t);
  fs.unlinkSync(join(root,'docs/site/files/template-guide.pdf'));
  assert.throws(() => run('check.cjs'), /template-guide.pdf/);
});

test('flow, table and active state point to the same module', t => {
  const {read} = fixture(t);
  const html = read('docs/site/technical/project-core/modules/navigation.html');
  assert.match(html, /href="navigation.html" aria-current="page">Navigation/);
  assert.match(html, /<strong>Navigation<\/strong>/);
  assert.match(html, /href="rendering.html"/);
});

test('first-party files preserve attribution', () => {
  const vendor = /^(tools\/marked|docs\/site\/assets\/(fonts\/|mermaid)|LICENSE$|docs\/site\/files\/)/;
  for (const name of ['build.cjs','check.cjs','site.toml','CHARTER.md','README.md','NOTICE','package-source.sh',
    ...['theme','docs','content','tests'].flatMap(dir => fs.readdirSync(dir,{recursive:true}).map(file=>dir+'/'+file))]) {
    if (!vendor.test(name) && fs.statSync(name).isFile() && /(?:\.(cjs|css|js|svg|md|html|toml|sh)|NOTICE)$/.test(name)) {
      assert.match(fs.readFileSync(name,'utf8'), /(?:©|Copyright).*Frederick Bloom/, name);
    }
  }
});
