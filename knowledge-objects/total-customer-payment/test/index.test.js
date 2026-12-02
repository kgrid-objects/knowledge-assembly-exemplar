'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { calculateTotalCustomerPayment: calculate } = require('..');

test('adds merchandise, shipping, and sales tax', () => {
  assert.deepEqual(calculate({ M: '90.00', H: '5.00', T: '5.40' }), { P: '100.40' });
  assert.deepEqual(calculate({ M: 90, H: 5, T: 5.4 }), { P: '100.40' });
  assert.deepEqual(calculate({ M: 0, H: 0, T: 0 }), { P: '0.00' });
  assert.deepEqual(calculate({ M: '90.00', H: 0, T: '5.40' }), { P: '95.40' });
});

test('adds exact decimal values without rounding', () => {
  assert.deepEqual(calculate({ M: '0.1', H: '0.2', T: '0.00005' }), { P: '0.30005' });
  assert.deepEqual(
    calculate({ M: '123456789012345678901234567890.123456789', H: '0.1', T: '0.000000001' }),
    { P: '123456789012345678901234567890.22345679' }
  );
  assert.deepEqual(calculate({ M: '1e2', H: '5e0', T: '6e-2' }), { P: '105.06' });
});

test('requires an input object and all three inputs', () => {
  for (const inputs of [undefined, null, [], 'invalid', 1]) {
    assert.throws(() => calculate(inputs), TypeError);
  }
  for (const name of ['M', 'H', 'T']) {
    const inputs = { M: 90, H: 5, T: 5.4 };
    delete inputs[name];
    assert.throws(() => calculate(inputs), { name: 'TypeError', message: new RegExp(name) });
  }
});

test('rejects invalid and negative values for every input', () => {
  for (const name of ['M', 'H', 'T']) {
    for (const value of [undefined, null, true, {}, [], '', ' ', 'invalid', 'NaN', 'Infinity', NaN, Infinity, -Infinity]) {
      assert.throws(
        () => calculate({ M: 90, H: 5, T: 5.4, [name]: value }),
        { name: 'TypeError', message: new RegExp(name) }
      );
    }
    assert.throws(
      () => calculate({ M: 90, H: 5, T: 5.4, [name]: '-0.00001' }),
      { name: 'RangeError', message: new RegExp(name) }
    );
  }
});
