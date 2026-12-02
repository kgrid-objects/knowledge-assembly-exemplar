# Computational Knowledge Specification: Shipping Charge to Customer

**Identifier:** KAE-1-KO-2

**Version:** 1.0

## 1. Purpose

Compute the shipping charge to the customer based on the merchandise price.

## 2. Computational Specification

- H = 0 if M ≥ h.
- H = s if M < h.

## 3. Variable Definitions

| Variable | Definition | Type | Unit | Valid range |
| --- | --- | --- | --- | --- |
| M | Discounted merchandise price | Decimal | Currency | ≥ 0 |
| h | Free-shipping threshold | Decimal | Currency | ≥ 0 |
| s | Shipping cost; charged to the customer below the threshold | Decimal | Currency | ≥ 0 |
| H | Shipping charge to customer | Decimal | Currency | ≥ 0 |

All monetary values must use the same currency.
The shipping cost s is incurred even when H = 0.

## 4. Requirements

- Inputs: M, h, s. Output: H.
- All inputs are required and validated, including when M ≥ h.
- Invalid or missing inputs shall produce an error.
- Decimal comparisons shall be exact, without rounding.
- Currency conversion, taxes, and currency-specific rounding are excluded.

## 5. Example Test Cases

Given M = 49.99, h = 50.00, and s = 5.00, H = 5.00.
Given M = 50.00, h = 50.00, and s = 5.00, H = 0.00.
