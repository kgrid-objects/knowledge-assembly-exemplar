# Retailer profit inputs and output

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
