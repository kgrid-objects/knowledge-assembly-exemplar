import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, readFile, readdir, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from 'vite';
import { JSDOM } from 'jsdom';

test('build emits one self-contained browser script using the existing assembly and all four KOs', async context => {
  const output = await mkdtemp(path.join(tmpdir(), 'retailer-profit-build-'));
  context.after(() => rm(output, { recursive: true, force: true }));
  const root = fileURLToPath(new URL('..', import.meta.url));
  const bundle = await build({
    root,
    configFile: path.join(root, 'vite.config.js'),
    logLevel: 'silent',
    build: { outDir: output }
  });
  const chunks = bundle.output.filter(item => item.type === 'chunk');
  assert.equal(chunks.length, 1);
  const assets = await readdir(path.join(output, 'assets'));
  assert.equal(assets.filter(name => name.endsWith('.js')).length, 1);
  const modules = Object.keys(chunks[0].modules).map(name => name.replaceAll('\\', '/'));
  for (const name of ['kae-1-ko-1', 'kae-1-ko-2', 'kae-1-ko-3', 'kae-1-ko-4', 'kae-1-ko-5']) {
    assert.ok(modules.some(id => id.endsWith(`/node_modules/${name}/index.js`)), `${name} is missing from the bundle`);
  }
  const installed = await readFile(new URL('../node_modules/kae-1-ko-5/index.js', import.meta.url), 'utf8');
  const existing = await readFile(new URL('../../index.js', import.meta.url), 'utf8');
  assert.equal(installed, existing, 'The bundled assembly must match the existing implementation');

  const dom = new JSDOM(await readFile(path.join(output, 'index.html'), 'utf8'), { runScripts: 'outside-only' });
  context.after(() => dom.window.close());
  dom.window.eval(chunks[0].code);
  assertReferenceCases(dom);
});

test('standalone build emits only one HTML file with executable inline JavaScript and CSS', async context => {
  const output = await mkdtemp(path.join(tmpdir(), 'retailer-profit-standalone-'));
  context.after(() => rm(output, { recursive: true, force: true }));
  const root = fileURLToPath(new URL('..', import.meta.url));
  await build({
    root,
    configFile: path.join(root, 'vite.config.js'),
    mode: 'standalone',
    logLevel: 'silent',
    build: { outDir: output }
  });
  assert.deepEqual(await readdir(output), ['index.html']);
  const dom = new JSDOM(await readFile(path.join(output, 'index.html'), 'utf8'), { runScripts: 'outside-only' });
  context.after(() => dom.window.close());
  const document = dom.window.document;
  assert.equal(document.querySelectorAll('script').length, 1);
  assert.equal(document.querySelectorAll('script[src], link[rel="stylesheet"], link[rel="modulepreload"]').length, 0);
  assert.equal(document.querySelectorAll('style').length, 1);
  assert.ok(document.querySelector('style').textContent.length > 0);
  dom.window.eval(document.querySelector('script').textContent);
  assertReferenceCases(dom);
});

function assertReferenceCases(dom) {
  const form = dom.window.document.querySelector('form');
  const reference = { q: '4', p: '25.00', d: '0.10', h: '100.00', s: '5.00', t: '0.06', c: '15.00', r: '0.03' };
  for (const [inputs, expected] of [
    [reference, '26.988'],
    [{ ...reference, h: '90.00' }, '22.138'],
    [{ q: '1', p: '1', d: '0', h: '0', s: '0', t: '0', c: '2', r: '0' }, '-1.00'],
    [Object.fromEntries(Object.keys(reference).map(key => [key, '0'])), '0.00'],
    [{ q: '9007199254740993', p: '1', d: '0', h: '0', s: '0', t: '0', c: '0.01', r: '0' }, '8917127262193583.07'],
    [{ q: '3', p: '0.1', d: '0.1', h: '0.2700000000000000001', s: '0.02', t: '0.1', c: '0.01', r: '0.1' }, '0.2083']
  ]) {
    for (const [name, value] of Object.entries(inputs)) form.elements.namedItem(name).value = value;
    form.dispatchEvent(new dom.window.Event('submit', { cancelable: true }));
    assert.equal(form.querySelector('#profit-result').textContent, expected);
    assert.equal(form.querySelector('#form-error').hidden, true);
  }
}
