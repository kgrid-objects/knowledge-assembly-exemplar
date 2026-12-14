# Computational Knowledge Specification: Sales Tax

**Identifier:** KAE-1-KO-3

**Version:** 1.0

## 1. Purpose

Compute sales tax on the discounted merchandise price.

## 2. Computational Specification

T = M × t

## 3. Variable Definitions

| Variable | Definition | Type | Unit | Valid range |
| --- | --- | --- | --- | --- |
| M | Discounted merchandise price | Decimal | Currency | ≥ 0 |
| t | Sales tax rate as a proportion | Decimal | Dimensionless | ≥ 0 |
| T | Sales tax | Decimal | Currency | ≥ 0 |

## 4. Requirements

- Inputs: M, t. Output: T.
- Both inputs are required and validated, including when either is zero.
- Invalid or missing inputs shall produce an error.
- Decimal arithmetic shall be used without intermediate or output rounding.
- The tax base is M; shipping charges are not included.
- Tax rate selection, currency conversion, and jurisdiction-specific rounding
  are excluded. The formula imposes no upper limit on t.

## 5. Example Test Case

Given M = 90.00 and t = 0.06, the expected output is T = 5.40.
