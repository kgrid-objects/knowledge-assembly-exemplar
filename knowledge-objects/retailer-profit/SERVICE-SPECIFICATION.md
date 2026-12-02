# Service Specification: Retailer Profit

**Knowledge object:** KAE-1-KO-5  
**Specification version:** 1.0  
**Package:** `kae-1-ko-5`  
**Package version:** 1.0.0

## 1. Service Interface

This is a synchronous, in-process JavaScript function, not an HTTP endpoint.
It implements the [computational specification](SPECIFICATION.md) and requires
Node.js 22 or newer.

## 2. Install

From the consuming Node.js application's root folder, install the local package:

```powershell
npm install "C:\dev\knowledge-assembly-exemplar\knowledge-objects\retailer-profit"
```

Replace the path with the package's location on your machine. Install its
dependencies from the knowledge object folder with `npm ci`. Alternatively, run
`npm pack` in that folder and install the resulting archive in the consuming
application; this does not require publishing to an npm registry.

## 3. Import and Call

CommonJS:

```javascript
const { calculateRetailerProfit } = require('kae-1-ko-5');
const result = calculateRetailerProfit({
  P: '100.40', T: '5.40', q: 4, c: '15.00', s: '5.00', r: '0.03'
});
console.log(result); // { R: '26.988' }
```

ES modules:

```javascript
import retailerProfit from 'kae-1-ko-5';

const { calculateRetailerProfit } = retailerProfit;
console.log(calculateRetailerProfit({
  P: '100.40', T: '5.40', q: 4, c: '15.00', s: '5.00', r: '0.03'
}));
// { R: '26.988' }
```

The package exports CommonJS; the default import uses Node.js CommonJS
interoperability. No server, callback, or configuration is required.

## 4. Input and Output

`calculateRetailerProfit({ P, T, q, c, s, r })` requires the total customer
payment `P`, sales tax `T`, quantity `q`, unit acquisition cost `c`, shipping
cost `s`, and processing fee rate `r`. All inputs are nonnegative; `q` must be
an integer, and monetary values must use the same currency. The rate is a
proportion (for example, `'0.03'` means 3%) with no upper limit imposed by the
formula. The retailer incurs `s` even when the customer pays no shipping charge.

Each input accepts a finite JavaScript number or decimal string, including
scientific notation. Use strings to preserve precision before the function is
called. Numeric quantities must be safe JavaScript integers; use strings for
larger integer quantities.

Returns `{ R: string }`, calculated exactly as `P - T - q * c - s - r * P`.
The signed decimal string has at least two fractional digits and retains any
additional digits without rounding. Negative values represent losses. Keep the
result as a string or use a decimal library for further calculations. Overhead,
currency conversion, and currency-specific rounding are excluded.

## 5. Errors

Errors are thrown synchronously; there is no fallback profit.

| Error | Conditions |
| --- | --- |
| `TypeError` | Missing or invalid input object; missing input; malformed decimal; unsupported type; non-finite number |
| `RangeError` | Negative input; fractional quantity; unsafe numeric quantity |
