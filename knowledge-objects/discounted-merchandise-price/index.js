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

function calculateDiscountedMerchandisePrice(inputs) {
  if (inputs === null || typeof inputs !== 'object' || Array.isArray(inputs)) {
    throw new TypeError('Inputs must be an object containing q, p, and d.');
  }

  const { q, p, d } = inputs;
  const quantity = readDecimal(q, 'q');
  const price = readDecimal(p, 'p');
  const discount = readDecimal(d, 'd');

  if (
    quantity.lt('0') ||
    !quantity.eq(quantity.round(0)) ||
    (typeof q === 'number' && !Number.isSafeInteger(q))
  ) {
    throw new RangeError('q must be a nonnegative integer; use a string for integers beyond the safe number range.');
  }
  if (price.lt('0')) {
    throw new RangeError('p must be nonnegative.');
  }
  if (discount.lt('0') || discount.gt('1')) {
    throw new RangeError('d must be between 0 and 1 inclusive.');
  }

  const merchandisePrice = quantity.times(price).times(new Big('1').minus(discount));
  const [whole, fraction = ''] = merchandisePrice.toFixed().split('.');

  return { M: `${whole}.${fraction.padEnd(2, '0')}` };
}

module.exports = { calculateDiscountedMerchandisePrice };
