# Library Service Specification: Retailer Profit Assembly

**Knowledge object:** KAE-1-KO-5  
**Specification version:** 1.0  
**Package:** `kae-1-ko-5`  
**Package version:** 1.0.0

## 1. Service Interface

This is a synchronous, in-process JavaScript function, not an HTTP endpoint.
The assembly shall implement the [computational specification](SPECIFICATION.md)
and requires Node.js 22 or newer. It accepts only the external lowercase inputs,
invokes the four dependency KOs to compute M, H, T, and P, and returns retailer
profit before overhead.

The assembly package declares `kae-1-ko-1`, `kae-1-ko-2`, `kae-1-ko-3`,
and `kae-1-ko-4` as runtime dependencies. Callers do not need to import or invoke
them separately.

## 2. Install

From the consuming Node.js application's root folder, install the local package:

```powershell
npm install "C:\dev\knowledge-assembly-exemplar\knowledge-objects\retailer-profit"
```

Replace the path with the package's location on your machine. The four sibling
KO folders must be available because they are local `file:` dependencies.
Run `npm ci` in the assembly folder before using the source-linked assembly.
The assembly's `.npmrc` installs the four KOs as copies rather than symlinks,
including their runtime dependencies. Rerun `npm ci` after changing a dependency
KO to refresh the copies.

Alternatively, run `npm pack` in the assembly folder after installing its
dependencies, then install the resulting archive in the consuming application.
The archive bundles the four dependency KOs, so their source folders are not
required by archive consumers. npm installs their runtime dependencies.
This does not require publishing to an npm registry.

## 3. Import and Call

CommonJS:

```javascript
const { calculateRetailerProfit } = require('kae-1-ko-5');
const result = calculateRetailerProfit({
  q: 4, p: '25.00', d: '0.10', h: '100.00',
  s: '5.00', t: '0.06', c: '15.00', r: '0.03'
});
console.log(result); // { R: '26.988' }
```

ES modules:

```javascript
import retailerProfit from 'kae-1-ko-5';

const { calculateRetailerProfit } = retailerProfit;
console.log(calculateRetailerProfit({
  q: 4, p: '25.00', d: '0.10', h: '100.00',
  s: '5.00', t: '0.06', c: '15.00', r: '0.03'
}));
// { R: '26.988' }
```

The package exports CommonJS; the default import uses Node.js CommonJS
interoperability. No server, callback, or configuration is required.

## 4. Input and Output

`calculateRetailerProfit({ q, p, d, h, s, t, c, r })`

All eight lowercase inputs are required:

| Input | Meaning | Constraint |
| --- | --- | --- |
| `q` | Quantity ordered | Nonnegative integer |
| `p` | Unit selling price | Nonnegative decimal |
| `d` | Discount rate | Decimal from 0 through 1 inclusive |
| `h` | Free shipping threshold | Nonnegative decimal |
| `s` | Shipping cost | Nonnegative decimal |
| `t` | Sales tax rate | Nonnegative decimal |
| `c` | Unit acquisition cost | Nonnegative decimal |
| `r` | Payment processing fee rate | Nonnegative decimal |

Monetary values must use the same currency. Rates `d`, `t`, and `r` are
proportions (for example, `'0.03'` means 3%). The formulas impose no upper limit
on `t` or `r`. The retailer incurs `s` even when the customer pays no shipping
charge.

Each input accepts a finite JavaScript number or decimal string, including
scientific notation. Use strings to preserve precision before the function is
called. Numeric quantities must be safe JavaScript integers; use strings for
larger integer quantities.

`M`, `H`, `T`, and `P` are internal computed values, not caller inputs. The
assembly ignores caller-supplied uppercase properties and always uses dependency
results. It obtains them from these dependency calls rather than duplicating
their calculations:

| Package | Function call | Result |
| --- | --- | --- |
| `kae-1-ko-1` | `calculateDiscountedMerchandisePrice({ q, p, d })` | `{ M }` |
| `kae-1-ko-2` | `calculateShippingCharge({ M, h, s })` | `{ H }` |
| `kae-1-ko-3` | `calculateSalesTax({ M, t })` | `{ T }` |
| `kae-1-ko-4` | `calculateTotalCustomerPayment({ M, H, T })` | `{ P }` |

The merchandise price is computed first, then shipping and tax, then total
payment. Decimal-string outputs shall be passed between KOs and into the final
calculation without conversion to JavaScript numbers or rounding.

Returns `{ R: string }`, calculated exactly as `P - T - q * c - s - r * P`.
The signed decimal string has at least two fractional digits and retains any
additional digits without rounding. Negative values represent losses. Keep the
result as a string or use a decimal library for further calculations. Overhead,
currency conversion, and currency-specific rounding are excluded.

For the example above, the dependency results are `M = '90.00'`, `H = '5.00'`,
`T = '5.40'`, and `P = '100.40'`. Changing only `h` to `'90.00'` gives free
customer shipping and returns `{ R: '22.138' }`; shipping cost `s` is still
subtracted. Intermediate values are not included in the returned object.

## 5. Errors

Errors are thrown synchronously; there is no fallback profit. All inputs are
required and validated, including when another input is zero. Dependency errors
shall be surfaced to the caller without fallback intermediate values.

| Error | Conditions |
| --- | --- |
| `TypeError` | Missing or invalid input object; missing input; malformed decimal; unsupported type; non-finite number |
| `RangeError` | Negative input; fractional quantity; unsafe numeric quantity; discount outside `[0, 1]` |
