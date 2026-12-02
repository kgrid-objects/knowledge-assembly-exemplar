'use strict';

const Big = require('big.js')();

Big.strict = true;

function readDecimal(value, name) {
  if (
    (typeof value !== 'string' && typeof value !== 'number') ||
    (typeof value === 'number' && !Number.isFinite(value))
  ) {
    throw new TypeError(`${name} is required and must be a finite number or decimal string.`);
  }

  try {
    return new Big(String(value));
  } catch (cause) {
    throw new TypeError(`${name} must be a valid decimal.`, { cause });
  }
}

function calculateRetailerProfit(inputs) {
  if (inputs === null || typeof inputs !== 'object' || Array.isArray(inputs)) {
    throw new TypeError('Inputs must be an object containing P, T, q, c, s, and r.');
  }

  const { P, T, q, c, s, r } = inputs;
  const payment = readDecimal(P, 'P');
  const tax = readDecimal(T, 'T');
  const quantity = readDecimal(q, 'q');
  const unitCost = readDecimal(c, 'c');
  const shippingCost = readDecimal(s, 's');
  const feeRate = readDecimal(r, 'r');

  if (
    quantity.lt('0') ||
    !quantity.eq(quantity.round(0)) ||
    (typeof q === 'number' && !Number.isSafeInteger(q))
  ) {
    throw new RangeError('q must be a nonnegative integer; use a string for integers beyond the safe number range.');
  }
  for (const [name, value] of [
    ['P', payment], ['T', tax], ['c', unitCost], ['s', shippingCost], ['r', feeRate]
  ]) {
    if (value.lt('0')) {
      throw new RangeError(`${name} must be nonnegative.`);
    }
  }

  const profit = payment.minus(tax).minus(quantity.times(unitCost))
    .minus(shippingCost).minus(feeRate.times(payment));
  const [whole, fraction = ''] = profit.toFixed().split('.');

  return { R: `${whole}.${fraction.padEnd(2, '0')}` };
}

module.exports = { calculateRetailerProfit };
