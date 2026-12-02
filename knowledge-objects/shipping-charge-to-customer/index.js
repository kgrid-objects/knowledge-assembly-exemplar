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

  let decimal;
  try {
    decimal = new Big(String(value));
  } catch (cause) {
    throw new TypeError(`${name} must be a valid decimal.`, { cause });
  }
  if (decimal.lt('0')) {
    throw new RangeError(`${name} must be nonnegative.`);
  }
  return decimal;
}

function calculateShippingCharge(inputs) {
  if (inputs === null || typeof inputs !== 'object' || Array.isArray(inputs)) {
    throw new TypeError('Inputs must be an object containing M, h, and s.');
  }

  const { M, h, s } = inputs;
  const merchandisePrice = readDecimal(M, 'M');
  const threshold = readDecimal(h, 'h');
  const shippingCharge = readDecimal(s, 's');

  const charge = merchandisePrice.gte(threshold) ? new Big('0') : shippingCharge;
  const [whole, fraction = ''] = charge.toFixed().split('.');
  return { H: `${whole}.${fraction.padEnd(2, '0')}` };
}

module.exports = { calculateShippingCharge };
