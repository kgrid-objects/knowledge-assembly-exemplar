# Service Specification: Total Customer Payment

**Knowledge object:** KAE-1-KO-4  
**Specification version:** 1.0  
**Package:** `kae-1-ko-4`  
**Package version:** 1.0.0

## 1. Service Interface

This is a synchronous, in-process JavaScript function, not an HTTP endpoint.
It implements the [computational specification](SPECIFICATION.md) and requires
Node.js 22 or newer.

## 2. Install

From the consuming Node.js application's root folder, install the local package:

```powershell
npm install "C:\dev\knowledge-assembly-exemplar\knowledge-objects\total-customer-payment"
```

Replace the path with the package's location on your machine. Install its
dependencies from the knowledge object folder with `npm ci`. Alternatively, run
`npm pack` in that folder and install the resulting archive in the consuming
application; this does not require publishing to an npm registry.

## 3. Import and Call

CommonJS:

```javascript
const { calculateTotalCustomerPayment } = require('kae-1-ko-4');
const result = calculateTotalCustomerPayment({ M: '90.00', H: '5.00', T: '5.40' });
console.log(result); // { P: '100.40' }
```

ES modules:

```javascript
import totalCustomerPayment from 'kae-1-ko-4';

const { calculateTotalCustomerPayment } = totalCustomerPayment;
console.log(calculateTotalCustomerPayment({ M: '90.00', H: '5.00', T: '5.40' }));
// { P: '100.40' }
```

The package exports CommonJS; the default import uses Node.js CommonJS
interoperability. No server, callback, or configuration is required.

## 4. Input and Output

`calculateTotalCustomerPayment({ M, H, T })` requires three nonnegative monetary
values in the same currency: discounted merchandise price `M`, shipping charge
`H`, and sales tax `T`. Each accepts a finite JavaScript number or decimal
string, including scientific notation. Use strings to preserve precision before
the function is called.

Returns `{ P: string }`, the sum of `M`, `H`, and `T`, with at least two
fractional digits and any additional digits retained without rounding. Addition
uses exact decimal arithmetic. Keep the result as a string or use a decimal
library for further calculations. Currency conversion, additional fees, and
currency-specific rounding are excluded.

## 5. Errors

Errors are thrown synchronously; there is no fallback payment amount.

| Error | Conditions |
| --- | --- |
| `TypeError` | Missing or invalid input object; missing input; malformed decimal; unsupported type; non-finite number |
| `RangeError` | Any input is negative |
