# Computational Knowledge Specification: Retailer Profit

**Identifier:** KAE-1-KO-5

**Version:** 1.0

## 1. Purpose

Compute retailer profit before overhead.

## 2. Computational Specification

R = P − T − q × c − s − r × P

## 3. Variable Definitions

| Variable | Definition | Source | Type | Unit | Valid range |
| --- | --- | --- | --- | --- | --- |
| P | Total customer payment | Computed | Decimal | Currency | ≥ 0 |
| T | Sales tax | Computed | Decimal | Currency | ≥ 0 |
| q | Quantity ordered | External input | Integer | Items | ≥ 0 |
| c | Unit acquisition cost | External input | Decimal | Currency/item | ≥ 0 |
| s | Shipping cost | External input | Decimal | Currency | ≥ 0 |
| r | Payment processing fee rate | External input | Decimal | Dimensionless | ≥ 0 |
| R | Retailer profit before overhead | Computed | Decimal | Currency | Signed |

All monetary values must use the same currency. The rate r is a proportion.
The shipping cost s is incurred even if the customer receives free shipping.
The formula imposes no upper limit on r.

## 4. Requirements

- Inputs: P, T, q, c, s, r. Output: R.
- All inputs are required and validated.
- Invalid or missing inputs shall produce an error.
- Decimal arithmetic shall be exact, without intermediate or output rounding.
- Negative results represent losses and shall not be clamped to zero.
- Overhead, currency conversion, and currency-specific rounding are excluded.

## 5. Example Test Case

Given P = 100.40, T = 5.40, q = 4, c = 15.00, s = 5.00, and r = 0.03,
the expected output is R = 26.988.
