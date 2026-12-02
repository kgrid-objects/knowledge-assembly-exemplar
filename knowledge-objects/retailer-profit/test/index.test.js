'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { calculateRetailerProfit: calculate } = require('..');

test('subtracts tax, acquisition cost, shipping, and processing fee', () => {
  assert.deepEqual(
    calculate({ P: '100.40', T: '5.40', q: 4, c: '15.00', s: '5.00', r: '0.03' }),
    { R: '26.988' }
  );
  assert.deepEqual(calculate({ P: 100, T: 5, q: 2, c: 10, s: 5, r: 0.1 }), { R: '60.00' });
  assert.deepEqual(calculate({ P: 0, T: 0, q: 0, c: 0, s: 0, r: 0 }), { R: '0.00' });
});

test('returns negative profit for a loss, including fractional cents', () => {
  assert.deepEqual(calculate({ P: '1', T: '0', q: 1, c: '2', s: '0', r: '0' }), { R: '-1.00' });
  assert.deepEqual(calculate({ P: '0', T: '0', q: 0, c: 0, s: '0.001', r: 0 }), { R: '-0.001' });
});

test('preserves exact decimal arithmetic and large quantities', () => {
  assert.deepEqual(
    calculate({ P: '0.3', T: '0.1', q: 1, c: '0.1', s: '0.1', r: '0' }),
    { R: '0.00' }
  );
  assert.deepEqual(
    calculate({ P: '1e2', T: 0, q: '9007199254740993', c: '0.01', s: 0, r: 0 }),
    { R: '-90071992547309.93' }
  );
  assert.deepEqual(calculate({ P: 10, T: 0, q: 0, c: 0, s: 0, r: '1.5' }), { R: '-5.00' });
});

test('requires an input object and all six inputs', () => {
  for (const inputs of [undefined, null, [], 'invalid', 1]) {
    assert.throws(() => calculate(inputs), TypeError);
  }
  for (const name of ['P', 'T', 'q', 'c', 's', 'r']) {
    const inputs = { P: 100, T: 5, q: 2, c: 10, s: 5, r: 0.1 };
    delete inputs[name];
    assert.throws(() => calculate(inputs), { name: 'TypeError', message: new RegExp(name) });
  }
});

test('rejects invalid and negative values for every input', () => {
  for (const name of ['P', 'T', 'q', 'c', 's', 'r']) {
    for (const value of [undefined, null, true, {}, [], '', ' ', 'invalid', 'NaN', 'Infinity', NaN, Infinity, -Infinity]) {
      assert.throws(
        () => calculate({ P: 100, T: 5, q: 2, c: 10, s: 5, r: 0.1, [name]: value }),
        { name: 'TypeError', message: new RegExp(name) }
      );
    }
    assert.throws(
      () => calculate({ P: 100, T: 5, q: 2, c: 10, s: 5, r: 0.1, [name]: '-0.00001' }),
      { name: 'RangeError', message: new RegExp(name) }
    );
  }
  for (const q of [1.5, '1.5', Number.MAX_SAFE_INTEGER + 1]) {
    assert.throws(() => calculate({ P: 100, T: 5, q, c: 10, s: 5, r: 0.1 }), RangeError);
  }
});
