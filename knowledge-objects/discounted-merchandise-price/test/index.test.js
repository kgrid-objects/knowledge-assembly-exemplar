'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { calculateDiscountedMerchandisePrice: calculate } = require('..');

test('matches the specification reference case', () => {
  assert.deepEqual(calculate({ q: 4, p: '25.00', d: '0.10' }), { M: '90.00' });
  assert.deepEqual(calculate({ q: 4, p: 25, d: 0.1 }), { M: '90.00' });
});

test('handles zero quantity, zero price, and discount boundaries', () => {
  for (const inputs of [
    { q: 0, p: 25, d: 0.1 },
    { q: 4, p: 0, d: 0.1 },
    { q: 4, p: 25, d: 1 }
  ]) {
    assert.deepEqual(calculate(inputs), { M: '0.00' });
  }
  assert.deepEqual(calculate({ q: 4, p: 25, d: 0 }), { M: '100.00' });
});

test('uses exact decimal arithmetic without intermediate or output rounding', () => {
  assert.deepEqual(calculate({ q: 3, p: '0.1', d: '0.1' }), { M: '0.27' });
  assert.deepEqual(calculate({ q: 1, p: '0.01', d: '0.005' }), { M: '0.00995' });
  assert.deepEqual(
    calculate({ q: 3, p: '123456789012345678901234567890.123456789', d: '0.1' }),
    { M: '333333330333333333033333333303.3333333303' }
  );
  assert.deepEqual(
    calculate({ q: '9007199254740993', p: '1', d: '0' }),
    { M: '9007199254740993.00' }
  );
});

test('requires an input object and all three inputs', () => {
  for (const inputs of [undefined, null, [], 'invalid', 1]) {
    assert.throws(() => calculate(inputs), TypeError);
  }
  for (const name of ['q', 'p', 'd']) {
    const inputs = { q: 4, p: 25, d: 0.1 };
    delete inputs[name];
    assert.throws(() => calculate(inputs), { name: 'TypeError', message: new RegExp(name) });
  }
});

test('rejects invalid decimal values for every input', () => {
  for (const name of ['q', 'p', 'd']) {
    for (const value of [undefined, null, true, {}, [], '', ' ', 'invalid', 'NaN', 'Infinity', NaN, Infinity, -Infinity]) {
      assert.throws(
        () => calculate({ q: 4, p: 25, d: 0.1, [name]: value }),
        { name: 'TypeError', message: new RegExp(name) }
      );
    }
  }
});

test('enforces input ranges and integer quantity', () => {
  for (const [name, values] of [
    ['q', [-1, '-0.1', 1.5, Number.MAX_SAFE_INTEGER + 1]],
    ['p', [-1, '-0.00001']],
    ['d', [-0.1, 1.1, '1.00000000000000000001']]
  ]) {
    for (const value of values) {
      assert.throws(
        () => calculate({ q: 4, p: 25, d: 0.1, [name]: value }),
        { name: 'RangeError', message: new RegExp(name) }
      );
    }
  }
});
