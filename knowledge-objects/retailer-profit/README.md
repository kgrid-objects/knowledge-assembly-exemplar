# Retailer Profit

**Identifier:** KAE-1-KO-5  
**Specification version:** 1.0  
**Package version:** 1.0.0

Computes retailer profit before overhead, `R = P - T - q * c - s - r * P`.
See the [computational specification](SPECIFICATION.md) and
[service specification](SERVICE-SPECIFICATION.md).

## Setup

Requires Node.js 22 or newer. From this folder, run:

```powershell
npm ci
npm test
```

## Usage

```javascript
const { calculateRetailerProfit } = require('kae-1-ko-5');

const result = calculateRetailerProfit({
  P: '100.40', T: '5.40', q: 4, c: '15.00', s: '5.00', r: '0.03'
});
console.log(result); // { R: '26.988' }
```

The example assumes the package is installed in the consuming project. To try it
inside this folder, use `require('./')` instead. `P` and `T` can come from the
[total customer payment](../total-customer-payment/README.md) and
[sales tax](../sales-tax/README.md) objects.

## Contract

All six inputs are required:

| Input | Meaning | Unit | Valid range |
| --- | --- | --- | --- |
| `P` | Total customer payment (computed) | Currency | Nonnegative |
| `T` | Sales tax (computed) | Currency | Nonnegative |
| `q` | Quantity ordered (external input) | Items | Nonnegative integer |
| `c` | Unit acquisition cost (external input) | Currency/item | Nonnegative |
| `s` | Shipping cost (external input) | Currency | Nonnegative |
| `r` | Payment processing fee rate (external input) | Dimensionless | Nonnegative |

All monetary amounts must use the same currency. `r` is a proportion: `'0.03'`
means 3%. The formula does not impose an upper limit on `r`. The shipping cost
`s` is subtracted even when the customer pays no shipping charge.

Inputs accept finite JavaScript numbers or decimal strings (including scientific
notation). Use strings to preserve decimal precision at the API boundary.
Numeric `q` values must be safe integers; larger quantities must be strings.
Booleans, nulls, empty strings, whitespace, and other non-decimal values are not
accepted. All inputs are validated even when another input is zero.

The output is `{ R: string }`, a signed decimal currency value with at least two
fractional digits. A negative result represents a loss; additional fractional
digits are retained without rounding. The implementation uses `big.js` for exact
decimal arithmetic. Missing or malformed inputs throw `TypeError`; negative
inputs, fractional quantities, and unsafe numeric quantities throw
`RangeError`. Overhead, currency conversion, and currency-specific rounding are
outside this object's scope.

## Metadata

[ko-metadata.json](ko-metadata.json), [codemeta.json](codemeta.json), and
[domain-metadata.json](domain-metadata.json) describe the knowledge object,
software, and domain metadata, respectively. The domain metadata is currently
an empty placeholder.
