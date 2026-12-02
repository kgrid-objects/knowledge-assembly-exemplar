# Computational Knowledge Specification: Total Customer Payment

**Identifier:** KAE-1-KO-4

**Version:** 1.0

## 1. Purpose

Compute the total payment by the customer for merchandise, shipping, and tax.

## 2. Computational Specification

P = M + H + T

## 3. Variable Definitions

| Variable | Definition | Type | Unit | Valid range |
| --- | --- | --- | --- | --- |
| M | Discounted merchandise price | Decimal | Currency | ≥ 0 |
| H | Shipping charge to customer | Decimal | Currency | ≥ 0 |
| T | Sales tax | Decimal | Currency | ≥ 0 |
| P | Total customer payment | Decimal | Currency | ≥ 0 |

All monetary values must use the same currency.

## 4. Requirements

- Inputs: M, H, T. Output: P.
- All inputs are required.
- Invalid or missing inputs shall produce an error.
- Decimal addition shall be exact, without intermediate or output rounding.
- Currency conversion, additional fees, and currency-specific rounding are
  excluded.

## 5. Example Test Case

Given M = 90.00, H = 5.00, and T = 5.40, the expected output is P = 100.40.
