# Computational Knowledge Specification: Retailer Profit Assembly

**Identifier:** KAE-1-KO-5

**Version:** 1.0

## 1. Purpose

Compute retailer profit before overhead as a knowledge assembly. The assembly
accepts only external, lowercase inputs and uses the other four knowledge
objects as dependencies to compute the uppercase intermediate values.

## 2. Computational Specification

The assembly shall invoke these dependencies with the indicated inputs:

| Step | Dependency | Inputs | Output | Computation |
| --- | --- | --- | --- | --- |
| 1 | [KAE-1-KO-1: Discounted Merchandise Price](../packages/discounted-merchandise-price/docs/SPECIFICATION.md) | q, p, d | M | M = q × p × (1 − d) |
| 2 | [KAE-1-KO-2: Shipping Charge to Customer](../packages/shipping-charge-to-customer/docs/SPECIFICATION.md) | M, h, s | H | H = 0 if M ≥ h; otherwise H = s |
| 3 | [KAE-1-KO-3: Sales Tax](../packages/sales-tax/docs/SPECIFICATION.md) | M, t | T | T = M × t |
| 4 | [KAE-1-KO-4: Total Customer Payment](../packages/total-customer-payment/docs/SPECIFICATION.md) | M, H, T | P | P = M + H + T |

After computing P and T, the assembly calculates:

R = P − T − q × c − s − r × P

Steps 2 and 3 depend on step 1 and may run independently of one another.
Step 4 depends on both steps 2 and 3. The assembly must use the dependency
outputs rather than reimplementing their calculations.

## 3. Variable Definitions

| Variable | Definition | Source | Type | Unit | Valid range |
| --- | --- | --- | --- | --- | --- |
| q | Quantity ordered | External input | Integer | Items | ≥ 0 |
| p | Unit selling price | External input | Decimal | Currency/item | ≥ 0 |
| d | Discount rate | External input | Decimal | Dimensionless | [0, 1] |
| h | Free shipping threshold | External input | Decimal | Currency | ≥ 0 |
| s | Shipping cost | External input | Decimal | Currency | ≥ 0 |
| t | Sales tax rate | External input | Decimal | Dimensionless | ≥ 0 |
| c | Unit acquisition cost | External input | Decimal | Currency/item | ≥ 0 |
| r | Payment processing fee rate | External input | Decimal | Dimensionless | ≥ 0 |
| M | Discounted merchandise price | Computed by KAE-1-KO-1 | Decimal | Currency | ≥ 0 |
| H | Shipping charge to customer | Computed by KAE-1-KO-2 | Decimal | Currency | ≥ 0 |
| T | Sales tax | Computed by KAE-1-KO-3 | Decimal | Currency | ≥ 0 |
| P | Total customer payment | Computed by KAE-1-KO-4 | Decimal | Currency | ≥ 0 |
| R | Retailer profit before overhead | Computed | Decimal | Currency | Signed |

All monetary values must use the same currency. Rates d, t, and r are proportions.
The shipping cost s is incurred even if the customer receives free shipping.
The formulas impose no upper limit on t or r.

## 4. Requirements

- External inputs: q, p, d, h, s, t, c, r. Output: R.
- M, H, T, and P shall be computed internally through the four dependency KOs,
  not supplied by the caller.
- All inputs are required and validated.
- Invalid or missing inputs shall produce an error.
- Dependency errors shall be surfaced to the caller without fallback values.
- Decimal arithmetic shall be exact, without intermediate or output rounding.
- Decimal-string dependency outputs shall retain their precision when passed
  between KOs and used in the final profit calculation.
- Negative results represent losses and shall not be clamped to zero.
- Overhead, currency conversion, and currency-specific rounding are excluded.

## 5. Example Test Cases

Given q = 4, p = 25.00, d = 0.10, h = 100.00, s = 5.00, t = 0.06,
c = 15.00, and r = 0.03:

- M = 90.00.
- H = 5.00.
- T = 5.40.
- P = 100.40.
- R = 26.988.

With the same inputs except h = 90.00, shipping is free to the customer:
H = 0.00, P = 95.40, and R = 22.138. The shipping cost s = 5.00 is still
subtracted from profit.
