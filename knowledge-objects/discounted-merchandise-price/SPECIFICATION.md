# Computational Knowledge Specification: Discounted Merchandise Price

**Identifier:** KAD-1-KO-1

**Version:** 1.0

## 1. Purpose

Compute the merchandise price after applying a proportional discount.

## 2. Computational Specification

M = q × p × (1 − d)

## 3. Variable Definitions

| Variable | Definition | Type | Unit | Valid range |
| --- | --- | --- | --- | --- |
| q | Quantity ordered | Integer | Items | ≥ 0 |
| p | Unit selling price | Decimal | Currency/item | ≥ 0 |
| d | Discount rate | Decimal | Dimensionless | [0, 1] |
| M | Discounted merchandise price | Decimal | Currency | ≥ 0 |

## 4. Requirements

- Inputs: q, p, d.
- Output: M.
- All inputs are required.
- Invalid or missing inputs shall produce an error.
- Decimal arithmetic shall be used without intermediate rounding.
- The output shall exclude shipping charges, taxes, and fees.

## 5. Reference Test Case

Given q = 4, p = 25.00, and d = 0.10, the expected output is M = 90.00.

END.
