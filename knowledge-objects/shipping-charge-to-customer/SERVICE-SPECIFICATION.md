# Service Specification: Shipping Charge to Customer

**Knowledge object:** KAE-1-KO-2  
**Specification version:** 1.0  
**Package:** `kae-1-ko-2`  
**Package version:** 1.0.0

## 1. Service Interface

This is a synchronous, in-process JavaScript function, not an HTTP endpoint.
It implements the [computational specification](SPECIFICATION.md) and requires
Node.js 22 or newer.

## 2. Install

From the consuming Node.js application's root folder, install the local package:

```powershell
npm install "C:\dev\knowledge-assembly-exemplar\knowledge-objects\shipping-charge-to-customer"
```

Replace the path with the package's location on your machine. Install its
dependencies from the knowledge object folder with `npm ci`. Alternatively, run
`npm pack` in that folder and install the resulting archive in the consuming
application; this does not require publishing to an npm registry.

## 3. Import and Call

CommonJS:

```javascript
const { calculateShippingCharge } = require('kae-1-ko-2');
const result = calculateShippingCharge({ M: '49.99', h: '50.00', s: '5.00' });
console.log(result); // { H: '5.00' }
```

ES modules:

```javascript
import shippingCharge from 'kae-1-ko-2';

const { calculateShippingCharge } = shippingCharge;
console.log(calculateShippingCharge({ M: '50.00', h: '50.00', s: '5.00' }));
// { H: '0.00' }
```

The package exports CommonJS; the default import uses Node.js CommonJS
interoperability. No server, callback, or configuration is required.

## 4. Input and Output

`calculateShippingCharge({ M, h, s })` requires three nonnegative monetary
values in the same currency: the discounted merchandise price `M`, the
free-shipping threshold `h`, and shipping cost `s`, which is charged to the
customer below the threshold. The retailer incurs `s` even when `H` is zero.
Each accepts a finite JavaScript number or decimal string, including scientific
notation. Use strings to preserve precision before the function is called.

Returns `{ H: string }`: `0` if `M >= h`, otherwise `s`. The value is formatted
with at least two fractional digits, retaining additional digits without
rounding. Comparisons use exact decimal arithmetic. Keep the result as a string
or use a decimal library for further calculations.

## 5. Errors

Errors are thrown synchronously; there is no fallback charge.

| Error | Conditions |
| --- | --- |
| `TypeError` | Missing or invalid input object; missing input; malformed decimal; unsupported type; non-finite number |
| `RangeError` | Any input is negative |

Every input is validated, even if `M >= h`.
