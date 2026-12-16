# Shipping Charge to Customer

**[View the Knowledge Object information page](https://kgrid-objects.github.io/knowledge-assembly-exemplar/packages/shipping-charge-to-customer/)**

**Identifier:** KAE-1-KO-2  
**Specification version:** 1.0  
**Package version:** 1.0.0

Computes `H = 0` when `M >= h`, otherwise `H = s`.
See the [computational specification](docs/SPECIFICATION.md) and
[service specification](docs/SERVICE-SPECIFICATION.md).

## Setup

Requires Node.js 22 or newer. From this folder, run:

```powershell
npm ci
npm test
```

## Usage

```javascript
const { calculateShippingCharge } = require('kae-1-ko-2');

const result = calculateShippingCharge({ M: '49.99', h: '50.00', s: '5.00' });
console.log(result); // { H: '5.00' }
```

The example assumes the package is installed in the consuming project. To try it
inside this folder, use `require('./')` instead. `M` can be the output of the
[discounted merchandise price object](../discounted-merchandise-price/README.md).

## Contract

All inputs are required, nonnegative currency values in the same currency:

| Input | Meaning |
| --- | --- |
| `M` | Discounted merchandise price |
| `h` | Minimum merchandise price for free shipping |
| `s` | Shipping cost; charged to the customer when `M` is below `h` |

The retailer incurs shipping cost `s` even when the customer receives free
shipping (`H = 0`).

Inputs accept finite JavaScript numbers or decimal strings (including scientific
notation). Use strings to preserve decimal precision at the API boundary.
Booleans, nulls, empty strings, whitespace, and other non-decimal values are not
accepted. All inputs are validated even when shipping is free.

The output is `{ H: string }`, a nonnegative decimal currency value with at
least two fractional digits. Additional fractional digits are retained without
rounding. The implementation uses `big.js` for exact decimal comparisons.
Missing or malformed inputs throw `TypeError`; negative inputs throw
`RangeError`. Currency conversion, taxes, and currency-specific rounding are
outside this object's scope.

## Metadata

[ko-metadata.json](ko-metadata.json), [codemeta-metadata.json](metadata/codemeta-metadata.json), and
[domain-metadata.json](metadata/domain-metadata.json) describe the knowledge object,
software, and domain metadata, respectively. The domain metadata is currently
an empty placeholder.
