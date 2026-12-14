# Retailer Profit Knowledge Assembly

**Identifier:** KAE-1-KO-5<br>
**Specification version:** 1.0<br>
**Package version:** 1.0.0

Computes retailer profit before overhead, `R = P - T - q * c - s - r * P`.
The assembly invokes four dependency KOs to compute `M`, `H`, `T`, and `P`
from external lowercase inputs.
See the [computational specification](SPECIFICATION.md),
[library service specification](LIBRARY_SERVICE_SPECIFICATION.md), and
[web interface service specification](WEB_INTERFACE_SERVICE_SPECIFICATION.md).

## Quick start

Clone the repository and open its root directory. The four Knowledge Objects
under [packages/](packages/) are included in the clone.

Requires Node.js 22 or newer. From the repository root, run:

```powershell
npm ci
npm test
```

The four dependency KO folders must be available in `packages/` when
installing from source. They are declared as local `file:` dependencies.
The package's `.npmrc` installs them as copies rather than symlinks, including
their runtime dependencies. Run `npm ci` again after changing a dependency KO.
`npm pack` bundles the four KOs so archive consumers do not need those source
folders.

## Run a calculation

From the repository root, start `node` and paste this example.

```javascript
const { calculateRetailerProfit } = require('./');

const result = calculateRetailerProfit({
  q: 4, p: '25.00', d: '0.10', h: '100.00',
  s: '5.00', t: '0.06', c: '15.00', r: '0.03'
});
console.log(result); // { R: '26.988' }
```

In a separate project with the package installed, use `require('kae-1-ko-5')`.

## Knowledge Object dependencies

The assembly calls
[discounted merchandise price](packages/discounted-merchandise-price/README.md),
[shipping charge](packages/shipping-charge-to-customer/README.md),
[sales tax](packages/sales-tax/README.md), and
[total customer payment](packages/total-customer-payment/README.md) internally.

## Web interface

The [web interface](web-interface/README.md) is a separate npm package inside this assembly.
It collects the eight lowercase inputs and exclusively calls the existing
`calculateRetailerProfit` export. Vite bundles the web UI, assembly, and all
four dependency KOs into one browser-compatible JavaScript file.

After installing the assembly dependencies above:

```powershell
cd web-interface
npm ci
npm test
npm run build
npm run preview
```

See the [web interface README](web-interface/README.md) for runtime requirements, development,
and static deployment instructions.

## Contract

All eight external inputs are required:

| Input | Meaning | Unit | Valid range |
| --- | --- | --- | --- |
| `q` | Quantity ordered (external input) | Items | Nonnegative integer |
| `p` | Unit selling price (external input) | Currency/item | Nonnegative |
| `d` | Discount rate (external input) | Dimensionless | 0 through 1 inclusive |
| `h` | Free shipping threshold (external input) | Currency | Nonnegative |
| `s` | Shipping cost (external input) | Currency | Nonnegative |
| `t` | Sales tax rate (external input) | Dimensionless | Nonnegative |
| `c` | Unit acquisition cost (external input) | Currency/item | Nonnegative |
| `r` | Payment processing fee rate (external input) | Dimensionless | Nonnegative |

All monetary amounts must use the same currency. Rates `d`, `t`, and `r` are
proportions: `'0.03'` means 3%. The formulas do not impose an upper limit on `t`
or `r`. The shipping cost `s` is subtracted even when the customer pays no
shipping charge. Caller-supplied uppercase properties are ignored; the assembly
always uses the dependency results.

Inputs accept finite JavaScript numbers or decimal strings (including scientific
notation). Use strings to preserve decimal precision at the API boundary.
Numeric `q` values must be safe integers; larger quantities must be strings.
Booleans, nulls, empty strings, whitespace, and other non-decimal values are not
accepted. All inputs are validated even when another input is zero.

The output is `{ R: string }`, a signed decimal currency value with at least two
fractional digits. A negative result represents a loss; additional fractional
digits are retained without rounding. The implementation uses `big.js` for exact
decimal arithmetic. Missing or malformed inputs throw `TypeError`; negative
inputs, fractional quantities, unsafe numeric quantities, and discounts outside
`[0, 1]` throw `RangeError`. Dependency errors propagate without fallback values.
Overhead, currency conversion, and currency-specific rounding are outside this
object's scope.

## Metadata

Open the [Assembly information page](index.html) locally in a browser to explore the Knowledge Objects and services.

[ko-metadata.json](ko-metadata.json), [codemeta.json](codemeta.json), and
[domain-metadata.json](domain-metadata.json) describe the knowledge assembly,
software, and domain metadata, respectively. The domain metadata is currently
an empty placeholder.

The assembly's `koio:hasKnowledge` contains a `koio:KnowledgeSet` referencing
the four dependency KOs and a separate `koio:Knowledge` item describing the
retailer-profit formula implemented by the assembly.

See the [GitHub identifier migration table](MIGRATION.md) for the five original and current locations.
