# Discounted Merchandise Price

**[View the Knowledge Object information page](https://kgrid-objects.github.io/knowledge-assembly-exemplar/packages/discounted-merchandise-price/)**

**Identifier:** KAE-1-KO-1  
**Specification version:** 1.0  
**Package version:** 1.0.0

See the [computational knowledge specification](docs/SPECIFICATION.md).
For dependency installation, imports, and the calling contract, see the
[service specification](docs/SERVICE-SPECIFICATION.md).

Computes `M = q * p * (1 - d)`, excluding shipping charges, taxes, and fees.

## Metadata

[ko-metadata.json](ko-metadata.json) describes the knowledge object, knowledge, service,
tests, implementations, and documentation as JSON-LD. Its classes and properties
come only from [KOIO 2.1](https://kgrid.org/koio/2.1/koio.owl),
[Schema.org](https://schema.org/),
[PAV](https://pav-ontology.github.io/pav/), and
[CodeMeta](https://codemeta.github.io/).

An inline context declares only these four namespaces. It intentionally avoids
the KOIO remote context's aliases to other vocabularies, including `implementedBy`,
`dependsOn`, and `JavaScript`. Programming language is instead a Schema.org text
value; `schema:about` links source code to the component it describes without
claiming a formal implementation relationship from an excluded ontology.
`koio:KOIOVersion` identifies the ontology version, `pav:version` records the
package and knowledge versions, and `schema:version` records document versions.
JSON-LD keywords such as `@id` and `@type` provide serialization structure, not
additional domain vocabulary.

Relative identifiers resolve against the metadata document's location. The npm
package includes the metadata, documentation, and test source so referenced local
files remain available. No unverified authors, dates, licenses, or persistent
identifiers are asserted.

## Setup

Requires Node.js 22 or newer. From this folder, run:

```powershell
npm ci
npm test
```

## Usage

```javascript
const { calculateDiscountedMerchandisePrice } = require('kae-1-ko-1');

const result = calculateDiscountedMerchandisePrice({
  q: 4,
  p: '25.00',
  d: '0.10'
});

console.log(result); // { M: '90.00' }
```

The example assumes the package is installed in the consuming project. To try it
inside this folder, use `require('./')` instead.

## Contract

Pass one object containing all three required inputs:

| Input | Meaning | Unit | Valid range |
| --- | --- | --- | --- |
| `q` | Integer quantity ordered | Items | Nonnegative integer |
| `p` | Decimal unit selling price | Currency/item | Nonnegative |
| `d` | Decimal discount rate | Dimensionless | 0 through 1 inclusive |

Inputs accept finite JavaScript numbers or decimal strings (including scientific
notation). Use strings to preserve decimal precision at the API boundary.
Numeric `q` values must be safe integers; larger quantities must be strings.
Booleans, nulls, empty strings, whitespace, and other non-decimal values are not
accepted.

The output is `{ M: string }`, where `M` is a nonnegative decimal currency value.
It has at least two fractional digits, preserving any additional fractional
digits without rounding. The reference case `q = 4`, `p = 25.00`, `d = 0.10`
returns `{ M: '90.00' }`.

The implementation uses `big.js` for exact decimal multiplication and subtraction,
with no intermediate rounding. Missing or malformed inputs throw `TypeError`;
out-of-range inputs (including non-integer quantities) throw `RangeError`.
Currency conversion and currency-specific rounding are outside this object's scope.
