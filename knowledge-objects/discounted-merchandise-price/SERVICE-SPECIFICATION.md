# Service Specification: Discounted Merchandise Price

**Knowledge object:** KAD-1-KO-1  
**Specification version:** 1.0  
**Package:** `kad-1-ko-1`  
**Package version:** 1.0.0

## 1. Service Interface

This service is a synchronous, in-process JavaScript function, not an HTTP
endpoint. It implements the [computational specification](SPECIFICATION.md).
The consuming application must use Node.js 22 or newer.

## 2. Add the Package as a Dependency

From the consuming Node.js application's root folder (containing its
`package.json`), install the local knowledge object:

```powershell
npm install "C:\dev\knowledge-assembly-exemplar\knowledge-objects\discounted-merchandise-price"
```

Replace the path with the package's location on your machine. npm records a
local `file:` dependency named `kad-1-ko-1` in the application's `package.json`.
Keep that local package available when installing or running the application.
Install the knowledge object's own dependencies from its folder:

```powershell
Set-Location "C:\dev\knowledge-assembly-exemplar\knowledge-objects\discounted-merchandise-price"
npm ci
```

For distribution without depending on the source folder, run `npm pack` in the
knowledge object folder, then install the resulting archive from the consuming
application:

```powershell
npm install "C:\path\to\kad-1-ko-1-1.0.0.tgz"
```

The archive installation installs the package's runtime dependencies as well.
These instructions do not require the package to be published to an npm registry.

## 3. Import and Call

### CommonJS

Use this in a `.cjs` file, or a `.js` file in a CommonJS application:

```javascript
const { calculateDiscountedMerchandisePrice } = require('kad-1-ko-1');

const result = calculateDiscountedMerchandisePrice({
  q: 4,
  p: '25.00',
  d: '0.10'
});

console.log(result);   // { M: '90.00' }
console.log(result.M); // '90.00'
```

### ES Modules

Use this in a `.mjs` file, or a `.js` file in an application with
`"type": "module"`:

```javascript
import discountedMerchandisePrice from 'kad-1-ko-1';

const { calculateDiscountedMerchandisePrice } = discountedMerchandisePrice;

const result = calculateDiscountedMerchandisePrice({
  q: 4,
  p: '25.00',
  d: '0.10'
});

console.log(result); // { M: '90.00' }
```

The package exports CommonJS; the default import above accesses its exported
object using Node.js CommonJS interoperability. No `await`, callback, server,
or configuration is required.

## 4. Input Contract

`calculateDiscountedMerchandisePrice({ q, p, d })`

All three properties are required. Each accepts a finite JavaScript number or a
decimal string, including scientific notation.

| Property | Meaning | Constraint |
| --- | --- | --- |
| `q` | Quantity ordered, in items | Nonnegative integer |
| `p` | Unit selling price, in currency per item | Nonnegative decimal |
| `d` | Proportional discount rate | Decimal from 0 through 1 inclusive |

Use decimal strings to preserve precision before the function is called.
Numeric quantities must be safe JavaScript integers; use strings for larger
integer quantities. A discount of `'0.10'` means 10%, not 0.10%.

## 5. Output Contract

The function returns an object with one property:

```javascript
{ M: '90.00' }
```

`M` is a nonnegative decimal string representing `q * p * (1 - d)` in currency.
The calculation uses exact decimal arithmetic without intermediate rounding.
The string has at least two fractional digits and retains any additional digits;
for example, `{ q: 1, p: '0.01', d: '0.005' }` returns `{ M: '0.00995' }`.

Keep the result as a decimal string, or use a decimal arithmetic library for
further calculations. Converting it to a JavaScript number can lose precision.
Shipping charges, taxes, fees, currency conversion, and currency-specific rounding
are excluded.

## 6. Errors

Errors are thrown synchronously; the function does not return an error object
or a fallback price.

| Error | Conditions |
| --- | --- |
| `TypeError` | Missing or invalid input object; missing input properties; malformed decimal values; unsupported types; non-finite numbers |
| `RangeError` | Negative quantity or price; fractional quantity; unsafe numeric quantity; discount outside `[0, 1]` |

For example, the following call throws `RangeError`:

```javascript
calculateDiscountedMerchandisePrice({ q: 4, p: '25.00', d: '1.10' });
```

The consuming application is responsible for handling these exceptions at its
appropriate error boundary.
