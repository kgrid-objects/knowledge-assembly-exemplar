'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { calculateShippingCharge: calculate } = require('..');

test('charges shipping below the threshold and not at or above it', () => {
  assert.deepEqual(calculate({ M: '49.99', h: '50.00', s: '5.00' }), { H: '5.00' });
  assert.deepEqual(calculate({ M: '50.00', h: '50.00', s: '5.00' }), { H: '0.00' });
  assert.deepEqual(calculate({ M: 51, h: 50, s: 5 }), { H: '0.00' });
  assert.deepEqual(calculate({ M: 0, h: 0, s: 5 }), { H: '0.00' });
  assert.deepEqual(calculate({ M: 0, h: 1, s: 0 }), { H: '0.00' });
});

test('compares exact decimal values and preserves charge precision', () => {
  assert.deepEqual(
    calculate({ M: '100.000000000000000001', h: '100.000000000000000002', s: '1.2345' }),
    { H: '1.2345' }
  );
  assert.deepEqual(calculate({ M: '1e2', h: '100.0', s: '5e0' }), { H: '0.00' });
});

test('requires an input object and every input even when shipping is free', () => {
  for (const inputs of [undefined, null, [], 'invalid', 1]) {
    assert.throws(() => calculate(inputs), TypeError);
  }
  for (const name of ['M', 'h', 's']) {
    const inputs = { M: 100, h: 50, s: 5 };
    delete inputs[name];
    assert.throws(() => calculate(inputs), { name: 'TypeError', message: new RegExp(name) });
  }
});

test('rejects invalid and negative values for every input', () => {
  for (const name of ['M', 'h', 's']) {
    for (const value of [undefined, null, true, {}, [], '', ' ', 'invalid', 'NaN', 'Infinity', NaN, Infinity, -Infinity]) {
      assert.throws(
        () => calculate({ M: 100, h: 50, s: 5, [name]: value }),
        { name: 'TypeError', message: new RegExp(name) }
      );
    }
    assert.throws(
      () => calculate({ M: 100, h: 50, s: 5, [name]: '-0.00001' }),
      { name: 'RangeError', message: new RegExp(name) }
    );
  }
});
