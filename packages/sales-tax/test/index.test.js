'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { calculateSalesTax: calculate } = require('..');

test('calculates tax on the merchandise price', () => {
  assert.deepEqual(calculate({ M: '90.00', t: '0.06' }), { T: '5.40' });
  assert.deepEqual(calculate({ M: 90, t: 0.06 }), { T: '5.40' });
  assert.deepEqual(calculate({ M: 0, t: '0.06' }), { T: '0.00' });
  assert.deepEqual(calculate({ M: '90.00', t: 0 }), { T: '0.00' });
  assert.deepEqual(calculate({ M: 10, t: '1.5' }), { T: '15.00' });
});

test('preserves exact decimal multiplication without rounding', () => {
  assert.deepEqual(calculate({ M: '0.01', t: '0.005' }), { T: '0.00005' });
  assert.deepEqual(
    calculate({ M: '123456789012345678901234567890.123456789', t: '0.1' }),
    { T: '12345678901234567890123456789.0123456789' }
  );
  assert.deepEqual(calculate({ M: '1e2', t: '6e-2' }), { T: '6.00' });
});

test('requires an input object and both inputs', () => {
  for (const inputs of [undefined, null, [], 'invalid', 1]) {
    assert.throws(() => calculate(inputs), TypeError);
  }
  for (const name of ['M', 't']) {
    const inputs = { M: 0, t: 0 };
    delete inputs[name];
    assert.throws(() => calculate(inputs), { name: 'TypeError', message: new RegExp(name) });
  }
});

test('rejects invalid and negative values for both inputs', () => {
  for (const name of ['M', 't']) {
    for (const value of [undefined, null, true, {}, [], '', ' ', 'invalid', 'NaN', 'Infinity', NaN, Infinity, -Infinity]) {
      assert.throws(
        () => calculate({ M: 90, t: 0.06, [name]: value }),
        { name: 'TypeError', message: new RegExp(name) }
      );
    }
    assert.throws(
      () => calculate({ M: 90, t: 0.06, [name]: '-0.00001' }),
      { name: 'RangeError', message: new RegExp(name) }
    );
  }
});
