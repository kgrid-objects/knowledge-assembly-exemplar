# Total Customer Payment

**[View the Knowledge Object information page](https://kgrid-objects.github.io/knowledge-assembly-exemplar/packages/total-customer-payment/)**

**Identifier:** KAE-1-KO-4  
**Specification version:** 1.0  
**Package version:** 1.0.0

Computes `P = M + H + T`. See the [computational specification](docs/SPECIFICATION.md)
and [service specification](docs/SERVICE-SPECIFICATION.md).

## Setup

Requires Node.js 22 or newer. From this folder, run:

```powershell
npm ci
npm test
```

## Usage

```javascript
const { calculateTotalCustomerPayment } = require('kae-1-ko-4');

const result = calculateTotalCustomerPayment({ M: '90.00', H: '5.00', T: '5.40' });
console.log(result); // { P: '100.40' }
```

The example assumes the package is installed in the consuming project. To try it
inside this folder, use `require('./')` instead. Inputs can be taken from the
[discounted merchandise price](../discounted-merchandise-price/README.md),
[shipping charge](../shipping-charge-to-customer/README.md), and
[sales tax](../sales-tax/README.md) objects.

## Contract

All inputs are required, nonnegative currency values in the same currency:

| Input | Meaning |
| --- | --- |
| `M` | Discounted merchandise price |
| `H` | Shipping charge to customer |
| `T` | Sales tax |

Inputs accept finite JavaScript numbers or decimal strings (including scientific
notation). Use strings to preserve decimal precision at the API boundary.
Booleans, nulls, empty strings, whitespace, and other non-decimal values are not
accepted.

The output is `{ P: string }`, a nonnegative decimal currency value with at
least two fractional digits. Additional fractional digits are retained without
rounding. The implementation uses `big.js` for exact decimal addition.
Missing or malformed inputs throw `TypeError`; negative inputs throw
`RangeError`. Currency conversion, additional fees, and currency-specific
rounding are outside this object's scope.

## Metadata

[ko-metadata.json](ko-metadata.json), [codemeta-metadata.json](metadata/codemeta-metadata.json), and
[domain-metadata.json](metadata/domain-metadata.json) describe the knowledge object,
software, and domain metadata, respectively. The domain metadata is currently
an empty placeholder.
