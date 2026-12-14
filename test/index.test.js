'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const merchandise = require('kae-1-ko-1');
const shipping = require('kae-1-ko-2');
const salesTax = require('kae-1-ko-3');
const totalPayment = require('kae-1-ko-4');
const { calculateRetailerProfit: calculate } = require('..');

const inputs = {
  q: 4, p: '25.00', d: '0.10', h: '100.00',
  s: '5.00', t: '0.06', c: '15.00', r: '0.03'
};

test('assembles paid- and free-shipping reference cases from lowercase inputs', () => {
  assert.deepEqual(calculate(inputs), { R: '26.988' });
  assert.deepEqual(calculate({ ...inputs, h: '90.00' }), { R: '22.138' });
  assert.deepEqual(
    calculate({ q: 4, p: 25, d: 0.1, h: 100, s: 5, t: 0.06, c: 15, r: 0.03 }),
    { R: '26.988' }
  );
  assert.deepEqual(
    calculate({ ...inputs, M: '0', H: '0', T: '0', P: '0' }),
    { R: '26.988' }
  );
});

test('passes dependency outputs directly into subsequent KOs', (context) => {
  const price = context.mock.method(merchandise, 'calculateDiscountedMerchandisePrice');
  const charge = context.mock.method(shipping, 'calculateShippingCharge');
  const tax = context.mock.method(salesTax, 'calculateSalesTax');
  const payment = context.mock.method(totalPayment, 'calculateTotalCustomerPayment');

  assert.deepEqual(calculate(inputs), { R: '26.988' });
  for (const [fn, expected] of [
    [price, { q: 4, p: '25.00', d: '0.10' }],
    [charge, { M: '90.00', h: '100.00', s: '5.00' }],
    [tax, { M: '90.00', t: '0.06' }],
    [payment, { M: '90.00', H: '5.00', T: '5.40' }]
  ]) {
    assert.equal(fn.mock.callCount(), 1);
    assert.deepEqual(fn.mock.calls[0].arguments, [expected]);
  }
});

test('surfaces dependency errors without wrapping or fallback values', (context) => {
  const failure = new RangeError('Shipping dependency failed.');
  context.mock.method(shipping, 'calculateShippingCharge', () => { throw failure; });
  const payment = context.mock.method(totalPayment, 'calculateTotalCustomerPayment');
  assert.throws(() => calculate(inputs), error => error === failure);
  assert.equal(payment.mock.callCount(), 0);
});

test('preserves fractional cents and exact shipping threshold comparisons', () => {
  const precise = { q: 3, p: '0.1', d: '0.1', h: '0.27', s: '0.02', t: '0.1', c: '0.01', r: '0.1' };
  assert.deepEqual(calculate(precise), { R: '0.1903' });
  assert.deepEqual(calculate({ ...precise, h: '0.2700000000000000001' }), { R: '0.2083' });
  assert.deepEqual(
    calculate({ ...inputs, q: '9007199254740993', p: '1e0', d: 0, h: 0, s: 0, t: 0, c: '0.01', r: 0 }),
    { R: '8917127262193583.07' }
  );
});

test('handles zero values, discount boundaries, and losses', () => {
  assert.deepEqual(calculate({ q: 0, p: 0, d: 0, h: 0, s: 0, t: 0, c: 0, r: 0 }), { R: '0.00' });
  assert.deepEqual(calculate({ ...inputs, d: 1, h: 0 }), { R: '-65.00' });
  assert.deepEqual(calculate({ ...inputs, q: 0, h: 0, s: '0.001' }), { R: '-0.001' });
  assert.deepEqual(
    calculate({ q: 1, p: 10, d: 0, h: 0, s: 0, t: '1.5', c: 0, r: '1.5' }),
    { R: '-27.50' }
  );
});

test('requires an input object and all eight external inputs', () => {
  for (const value of [undefined, null, [], 'invalid', 1]) {
    assert.throws(() => calculate(value), TypeError);
  }
  for (const name of Object.keys(inputs)) {
    const incomplete = { ...inputs };
    delete incomplete[name];
    assert.throws(() => calculate(incomplete), { name: 'TypeError', message: new RegExp(name) });
  }
  assert.throws(() => calculate({ P: '100.40', T: '5.40', q: 4, c: 15, s: 5, r: 0.03 }), TypeError);
});

test('rejects invalid external inputs even when quantity is zero', () => {
  for (const name of Object.keys(inputs)) {
    for (const value of [undefined, null, true, {}, [], '', ' ', 'invalid', 'NaN', 'Infinity', NaN, Infinity, -Infinity]) {
      assert.throws(
        () => calculate({ ...inputs, q: 0, [name]: value }),
        { name: 'TypeError', message: new RegExp(name) }
      );
    }
    assert.throws(
      () => calculate({ ...inputs, q: 0, [name]: '-0.00001' }),
      { name: 'RangeError', message: new RegExp(name) }
    );
  }
  for (const q of [1.5, '1.5', Number.MAX_SAFE_INTEGER + 1]) {
    assert.throws(() => calculate({ ...inputs, q }), { name: 'RangeError', message: /q/ });
  }
  assert.throws(() => calculate({ ...inputs, d: '1.00000000000000000001' }), { name: 'RangeError', message: /d/ });
});
