# Service Specification: Sales Tax

**Knowledge object:** KAE-1-KO-3  
**Specification version:** 1.0  
**Package:** `kae-1-ko-3`  
**Package version:** 1.0.0

## 1. Service Interface

This is a synchronous, in-process JavaScript function, not an HTTP endpoint.
It implements the [computational specification](SPECIFICATION.md) and requires
Node.js 22 or newer.

## 2. Install

From the consuming Node.js application's root folder, install the local package:

```powershell
npm install "C:\dev\knowledge-assembly-exemplar\knowledge-objects\sales-tax"
```

Replace the path with the package's location on your machine. Install its
dependencies from the knowledge object folder with `npm ci`. Alternatively, run
`npm pack` in that folder and install the resulting archive in the consuming
application; this does not require publishing to an npm registry.

## 3. Import and Call

CommonJS:

```javascript
const { calculateSalesTax } = require('kae-1-ko-3');
const result = calculateSalesTax({ M: '90.00', t: '0.06' });
console.log(result); // { T: '5.40' }
```

ES modules:

```javascript
import salesTax from 'kae-1-ko-3';

const { calculateSalesTax } = salesTax;
console.log(calculateSalesTax({ M: '90.00', t: '0.06' }));
// { T: '5.40' }
```

The package exports CommonJS; the default import uses Node.js CommonJS
interoperability. No server, callback, or configuration is required.

## 4. Input and Output

`calculateSalesTax({ M, t })` requires the nonnegative discounted merchandise
price `M` and the nonnegative tax rate `t`, expressed as a proportion. For
example, `'0.06'` means 6%. There is no upper limit on `t` in this formula.
Each input accepts a finite JavaScript number or decimal string, including
scientific notation. Use strings to preserve precision before the function is
called.

Returns `{ T: string }`, the product of `M` and `t`, with at least two
fractional digits and any additional digits retained without rounding.
Multiplication uses exact decimal arithmetic. Keep the result as a string or use
a decimal library for further calculations. Shipping is excluded from the tax
base; choosing the tax rate and applying jurisdiction-specific rounding are the
caller's responsibility.

## 5. Errors

Errors are thrown synchronously; there is no fallback tax amount.

| Error | Conditions |
| --- | --- |
| `TypeError` | Missing or invalid input object; missing input; malformed decimal; unsupported type; non-finite number |
| `RangeError` | Either input is negative |

Both inputs are validated even when one is zero.
