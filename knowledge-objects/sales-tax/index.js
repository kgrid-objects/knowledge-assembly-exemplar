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

function calculateSalesTax(inputs) {
  if (inputs === null || typeof inputs !== 'object' || Array.isArray(inputs)) {
    throw new TypeError('Inputs must be an object containing M and t.');
  }

  const { M, t } = inputs;
  const merchandisePrice = readDecimal(M, 'M');
  const taxRate = readDecimal(t, 't');
  const tax = merchandisePrice.times(taxRate);
  const [whole, fraction = ''] = tax.toFixed().split('.');

  return { T: `${whole}.${fraction.padEnd(2, '0')}` };
}

module.exports = { calculateSalesTax };
