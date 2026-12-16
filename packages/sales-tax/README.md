# Sales Tax

**[View the Knowledge Object information page](https://kgrid-objects.github.io/knowledge-assembly-exemplar/packages/sales-tax/)**

**Identifier:** KAE-1-KO-3  
**Specification version:** 1.0  
**Package version:** 1.0.0

Computes `T = M * t`. See the [computational specification](docs/SPECIFICATION.md)
and [service specification](docs/SERVICE-SPECIFICATION.md).

## Setup

Requires Node.js 22 or newer. From this folder, run:

```powershell
npm ci
npm test
```

## Usage

```javascript
const { calculateSalesTax } = require('kae-1-ko-3');

const result = calculateSalesTax({ M: '90.00', t: '0.06' });
console.log(result); // { T: '5.40' }
```

The example assumes the package is installed in the consuming project. To try it
inside this folder, use `require('./')` instead. `M` can be the output of the
[discounted merchandise price object](../discounted-merchandise-price/README.md).

## Contract

Both inputs are required:

| Input | Meaning | Unit | Valid range |
| --- | --- | --- | --- |
| `M` | Discounted merchandise price | Currency | Nonnegative |
| `t` | Sales tax rate as a proportion | Dimensionless | Nonnegative |

For example, use `'0.06'` for 6%. The formula does not impose an upper limit
on the rate; callers are responsible for supplying the applicable rate.
Inputs accept finite JavaScript numbers or decimal strings (including scientific
notation). Use strings to preserve decimal precision at the API boundary.
Booleans, nulls, empty strings, whitespace, and other non-decimal values are not
accepted. Both inputs are validated even when one is zero.

The output is `{ T: string }`, a nonnegative decimal currency value with at
least two fractional digits. Additional fractional digits are retained without
rounding. The implementation uses `big.js` for exact decimal multiplication.
Missing or malformed inputs throw `TypeError`; negative inputs throw
`RangeError`. Shipping is not included in the tax base. Tax rate selection,
currency conversion, and jurisdiction-specific rounding are outside this object's
scope.

## Metadata

[ko-metadata.json](ko-metadata.json), [codemeta-metadata.json](metadata/codemeta-metadata.json), and
[domain-metadata.json](metadata/domain-metadata.json) describe the knowledge object,
software, and domain metadata, respectively. The domain metadata is currently
an empty placeholder.
