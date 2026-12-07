'use strict';

const Big = require('big.js')();
const merchandise = require('kae-1-ko-1');
const shipping = require('kae-1-ko-2');
const salesTax = require('kae-1-ko-3');
const totalPayment = require('kae-1-ko-4');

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
    throw new TypeError('Inputs must be an object containing q, p, d, h, s, t, c, and r.');
  }

  const { q, p, d, h, s, t, c, r } = inputs;
  const { M } = merchandise.calculateDiscountedMerchandisePrice({ q, p, d });
  const { H } = shipping.calculateShippingCharge({ M, h, s });
  const { T } = salesTax.calculateSalesTax({ M, t });
  const { P } = totalPayment.calculateTotalCustomerPayment({ M, H, T });

  const unitCost = readDecimal(c, 'c');
  const feeRate = readDecimal(r, 'r');
  for (const [name, value] of [['c', unitCost], ['r', feeRate]]) {
    if (value.lt('0')) {
      throw new RangeError(`${name} must be nonnegative.`);
    }
  }

  const payment = new Big(P);
  const tax = new Big(T);
  const quantity = new Big(String(q));
  const shippingCost = new Big(String(s));
  const profit = payment.minus(tax).minus(quantity.times(unitCost))
    .minus(shippingCost).minus(feeRate.times(payment));
  const [whole, fraction = ''] = profit.toFixed().split('.');

  return { R: `${whole}.${fraction.padEnd(2, '0')}` };
}

module.exports = { calculateRetailerProfit };
