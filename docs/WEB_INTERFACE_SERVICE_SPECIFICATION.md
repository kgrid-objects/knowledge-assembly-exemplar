# Web Interface Service Specification: Retailer Profit Assembly

**Knowledge assembly:** KAE-1-KO-5  
**Specification version:** 1.0  
**Library package:** `kae-1-ko-5`  
**Package version:** 1.0.0  
**Status:** Implemented in [web-interface/](../web-interface/README.md)

## 1. Purpose and Service Interface

Provide a browser-based form for calculating retailer profit before overhead.
The web interface shall collect the eight external inputs from the user and invoke
`calculateRetailerProfit` from the assembly's existing
[library service](LIBRARY_SERVICE_SPECIFICATION.md).

The web interface shall have its own npm package declaring `kae-1-ko-5` as a runtime
dependency. Its exclusive calculation entry point shall be the
`calculateRetailerProfit` function implemented in the assembly's existing
[index.js](../index.js) and exported through that package's main entry point.
It shall not introduce a separate or copied implementation of that function,
directly invoke the four dependency KOs, or perform profit calculations in UI
code. The web interface is responsible only for gathering inputs, calling the
existing function, and presenting results or errors.

The [computational specification](SPECIFICATION.md) remains authoritative.
The web interface shall not reimplement any assembly or dependency KO formula.
Calculations shall run in the browser, without a calculation API or Node.js
runtime on the user's device.

## 2. User Inputs

Provide a labeled, required form field for each input:

| Field | Variable | Constraint |
| --- | --- | --- |
| Quantity ordered | `q` | Nonnegative integer |
| Unit selling price | `p` | Nonnegative decimal |
| Discount rate | `d` | Decimal from 0 through 1 inclusive |
| Free shipping threshold | `h` | Nonnegative decimal |
| Shipping cost | `s` | Nonnegative decimal |
| Sales tax rate | `t` | Nonnegative decimal |
| Unit acquisition cost | `c` | Nonnegative decimal |
| Payment processing fee rate | `r` | Nonnegative decimal |

Explain that all monetary values must use the same currency and that rates are
proportions, not percentages: `0.10` means 10%. Do not impose an upper limit on
`t` or `r`. Explain that shipping cost `s` applies even when shipping is free to
the customer.

Preserve field values as decimal strings, including scientific notation, as
accepted by the library. Do not use `Number`, `parseFloat`, `parseInt`, or numeric
form-control conversions before calling the assembly. Large integer quantities
and additional fractional digits must retain their precision. Do not replace
empty or invalid values with zero or any other default.

The user shall not enter `M`, `H`, `T`, `P`, or `R`.

## 3. Calculation and Results

On form submission:

1. Gather the current values of `q`, `p`, `d`, `h`, `s`, `t`, `c`, and `r`
   into one object containing decimal strings.
2. Call `calculateRetailerProfit` synchronously with that object. The library
   invokes the four KO dependencies to compute `M`, `H`, `T`, and `P`.
3. Display the returned `R` as "Retailer profit before overhead".

The library returns `{ R: string }`. Display that string without numeric
conversion or rounding, preserving the sign and all fractional digits.
Negative values represent losses and must not be clamped to zero.
Do not add an assumed currency symbol or introduce currency conversion.
Intermediate uppercase values are not returned by the library and are not
required in the interface.

Users shall be able to change inputs and calculate again without reloading the
page. Clear the previous result when inputs change or submission fails so it
cannot be mistaken for the result of the current inputs.

## 4. Validation, Errors, and Accessibility

Use the library's validation as the authoritative calculation boundary:

- Missing or malformed values produce `TypeError`.
- Negative inputs, fractional quantities, or discounts outside `[0, 1]`
  produce `RangeError`.
- Dependency errors propagate through the library.

The web interface shall handle calculation exceptions at the UI boundary and display
a visible error message, associating it with a field when identifiable. It
shall not display a fallback profit, suppress errors, or rely solely on console
logging. Unexpected failures shall show a clear calculation-failed message and
be logged for diagnosis.

Use explicit field labels, keyboard-accessible submission, and accessible
announcements for results and errors. Preserve entered values on failure so the
user can correct them.

## 5. Browser Bundling and Delivery

Use a bundler such as [Vite](https://vite.dev/) to build the web interface and library
into a single browser-compatible JavaScript file. The
[Vite configuration](../web-interface/vite.config.js) disables JavaScript code splitting.
See the [web interface README](../web-interface/README.md) for build and deployment commands.

The production build shall:

- Include the web interface logic, the assembly's `calculateRetailerProfit` function,
  all four dependency KO packages (`kae-1-ko-1` through `kae-1-ko-4`), and
  their required runtime dependencies, including `big.js`.
- Resolve the assembly through its package interface and declared dependencies,
  rather than copying formulas or dependency source into the web interface.
- Bundle the existing `index.js` implementation through that package entry
  point. Bundler transformations for browser compatibility shall preserve its
  behavior; no browser-specific replacement calculation function is permitted.
- Transform the CommonJS assembly and KO modules into browser-compatible code,
  including locally installed packages. A development server alone is not
  evidence that production bundling works.
- Emit exactly one runtime JavaScript file, without code-split chunks,
  externally loaded npm modules, CDN dependencies, or unresolved CommonJS
  `require` calls.
- Require no Node.js globals, Node-only APIs, or runtime npm resolution in the
  browser.

HTML and optional CSS assets may accompany the single JavaScript file.
Source maps, if generated for development, are not runtime dependencies.
Build tooling runs under Node.js with a version supported by the selected
bundler. End users need only a modern browser with JavaScript enabled.

The production assets shall be deployable on a static HTTP(S) host. Once
loaded, calculations shall require no network requests and shall not transmit
or persist user inputs.

### Standalone HTML Distribution

In addition to the standard build, `npm run build:standalone` shall produce
only `dist-standalone/index.html`. The single JavaScript bundle and CSS shall
be embedded in this HTML, with no external scripts, stylesheets, or other
required assets. Users shall be able to copy the file to another location and
open it directly using `file://` in a modern browser with JavaScript enabled,
without a server or internet connection. This distribution shall use the same
existing assembly function and preserve the standard service's behavior.

## 6. Acceptance Criteria

- Verify that the web interface imports `calculateRetailerProfit` from `kae-1-ko-5`
  and that this resolves to the assembly's existing `index.js`. Submission
  tests shall verify that collected inputs are passed to that function and its
  returned `R` is displayed unchanged. The web interface shall contain no duplicate
  calculation implementation or direct calls to the four dependency KOs.
- With `q = '4'`, `p = '25.00'`, `d = '0.10'`, `h = '100.00'`,
  `s = '5.00'`, `t = '0.06'`, `c = '15.00'`, and `r = '0.03'`, display
  `26.988`.
- With the same values except `h = '90.00'`, display `22.138`.
- With `q = '1'`, `p = '1'`, `d = '0'`, `h = '0'`, `s = '0'`, `t = '0'`,
  `c = '2'`, and `r = '0'`, display `-1.00`.
- With all eight inputs equal to `'0'`, display `0.00`.
- With `q = '9007199254740993'`, `p = '1'`, `d = '0'`, `h = '0'`,
  `s = '0'`, `t = '0'`, `c = '0.01'`, and `r = '0'`, display
  `8917127262193583.07` without loss of precision.
- Missing input, malformed decimal text, negative input, fractional `q`, and
  `d > 1` each produce a visible error and no current profit result.
- Correcting an invalid input allows a successful recalculation.
- A production build emits exactly one runtime JavaScript file and works when
  served independently of the source tree and npm installation. Verify the
  reference results in the production build of the web interface as well as on the development server.
- Once the production web interface loads, submitting the form causes no network
  requests. Labels, submission, results, and errors are keyboard- and
  assistive-technology accessible.
- The standalone build contains exactly one HTML file, and the reference
  calculations also work when it is opened directly using `file://`, without
  external asset requests.

## 7. Scope

This specification adds a second service over the existing assembly. It does
not change the library API, formulas, or decimal behavior. Authentication,
payment collection, persistent storage, tax-rate lookup, overhead,
currency conversion, and jurisdiction-specific rounding are excluded.
The implementation, build configuration, and tests are maintained in the
assembly's [web-interface package](../web-interface/README.md), separately from the library
service.
