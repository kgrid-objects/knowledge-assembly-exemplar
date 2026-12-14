import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { JSDOM } from 'jsdom';
import retailerProfit from 'kae-1-ko-5';
import { connectCalculator } from '../src/form.js';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const inputs = { q: '4', p: '25.00', d: '0.10', h: '100.00', s: '5.00', t: '0.06', c: '15.00', r: '0.03' };

function setup(context, values = inputs) {
  const dom = new JSDOM(html);
  context.after(() => dom.window.close());
  const form = dom.window.document.querySelector('form');
  connectCalculator(form);
  for (const [name, value] of Object.entries(values)) {
    form.elements.namedItem(name).value = value;
  }
  return {
    dom, form,
    result: form.querySelector('#profit-result'),
    error: form.querySelector('#form-error'),
    submit() { form.dispatchEvent(new dom.window.Event('submit', { bubbles: true, cancelable: true })); }
  };
}

test('submission exclusively delegates decimal strings to the assembly and displays its exact result', context => {
  const calculate = context.mock.method(retailerProfit, 'calculateRetailerProfit', () => ({ R: '-0.000123456789' }));
  const ui = setup(context);
  ui.submit();
  assert.equal(calculate.mock.callCount(), 1);
  assert.deepEqual(calculate.mock.calls[0].arguments, [inputs]);
  assert.equal(ui.result.textContent, '-0.000123456789');
  assert.equal(ui.error.hidden, true);
});

test('recalculates paid and free shipping and clears stale results on edit and reset', context => {
  const ui = setup(context);
  ui.submit();
  assert.equal(ui.result.textContent, '26.988');
  ui.form.elements.h.value = '90.00';
  ui.form.elements.h.dispatchEvent(new ui.dom.window.Event('input', { bubbles: true }));
  assert.equal(ui.result.textContent, '');
  ui.submit();
  assert.equal(ui.result.textContent, '22.138');
  ui.form.reset();
  assert.equal(ui.result.textContent, '');
  assert.equal(ui.form.elements.q.value, '');
});

test('shows library validation errors, retains inputs, and permits correction', context => {
  const ui = setup(context);
  for (const [name, value] of [['q', ''], ['p', 'invalid'], ['c', '-1'], ['q', '1.5'], ['d', '1.1']]) {
    for (const [key, valid] of Object.entries(inputs)) ui.form.elements.namedItem(key).value = valid;
    ui.form.elements.namedItem(name).value = value;
    ui.submit();
    assert.equal(ui.error.hidden, false);
    assert.match(ui.error.textContent, new RegExp(name));
    assert.equal(ui.result.textContent, '');
    assert.equal(ui.form.elements.namedItem(name).getAttribute('aria-invalid'), 'true');
    assert.equal(ui.dom.window.document.activeElement, ui.form.elements.namedItem(name));
    assert.equal(ui.form.elements.namedItem(name).value, value);
  }
  ui.form.elements.d.value = '0.10';
  ui.submit();
  assert.equal(ui.error.hidden, true);
  assert.equal(ui.form.elements.d.hasAttribute('aria-invalid'), false);
  assert.equal(ui.result.textContent, '26.988');
});

test('displays and logs unexpected failures without a fallback profit', context => {
  const failure = new Error('Dependency unavailable');
  context.mock.method(retailerProfit, 'calculateRetailerProfit', () => { throw failure; });
  const logged = context.mock.method(console, 'error', () => {});
  const ui = setup(context);
  ui.submit();
  assert.equal(ui.result.textContent, '');
  assert.equal(ui.error.hidden, false);
  assert.match(ui.error.textContent, /Calculation failed/);
  assert.equal(logged.mock.calls[0].arguments[1], failure);
});
