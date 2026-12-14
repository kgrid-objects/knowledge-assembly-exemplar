# Retailer Profit Web Interface

This web interface is a service of the Retailer Profit Knowledge Assembly. Its only
calculation entry point is `calculateRetailerProfit` from the `kae-1-ko-5`
dependency, implemented in the assembly's existing [index.js](../index.js).
The UI does not implement formulas or call the four dependency KOs directly.

## Setup

Use Node.js 22.22.2+, 24.15.0+, or 26+ within the supported ranges declared in
[package.json](package.json). These build/test requirements are separate from
the library's Node.js 22 minimum.

From the assembly folder, install its dependencies first:

```powershell
npm ci
cd web-interface
npm ci
```

The web interface is its own npm package inside the assembly. It declares
`kae-1-ko-5` as a local `file:..` dependency; `.npmrc` installs a copy, including
the assembly's bundled KOs. After changing the assembly or its KO dependencies,
refresh the assembly's dependencies and rerun `npm ci` here.
On Windows, stop running Vite dev or preview servers before reinstalling
dependencies so their native modules are not locked.

## Develop

From this folder:

```powershell
npm run dev
```

Open the local address printed by Vite. All inputs are required. Placeholder
values illustrate the reference case but are not defaults. Rates use
proportions, such as `0.06` for 6%. Inputs stay in memory on the page and are
never sent to a calculation server.

The development server uses network requests for development tooling; the
no-network-calculation guarantee is verified against the production build.

## Build and Deploy

```powershell
npm run build
npm run preview
```

The generated `dist` folder contains HTML, CSS, and exactly one runtime
JavaScript file containing the UI, the existing assembly implementation,
the four KOs, and their runtime dependencies. Deploy the contents of `dist`
to a static HTTP(S) host. Relative asset URLs also support hosting under a
subdirectory. Users do not need Node.js or npm. `npm run preview` is a local
verification server, not a production hosting service.

## Standalone HTML

```powershell
npm run build:standalone
```

This creates `dist-standalone/index.html`, a single distributable file containing
the web interface, CSS, and bundled JavaScript. Share or download that file and double-click
it to open it directly in a modern Chrome, Edge, Firefox, or Safari browser with
JavaScript enabled. No server, npm installation, companion assets, or internet
connection is required. The existing assembly function and KO calculations are
unchanged. This build is separate from the standard `dist` build.

## Verify

```powershell
npm test
```

The tests verify delegation to the actual assembly export, exact output display,
validation and recovery, error reporting, and stale-result clearing. A separate
build check verifies the single-script output, inclusion of all five packages,
identity of the installed assembly implementation, and calculations performed
by the built script without Node.js globals. The standalone build is also
checked to contain only one HTML file with inline JavaScript and CSS, and to
produce the same exact results.

See the [web interface service specification](../docs/WEB_INTERFACE_SERVICE_SPECIFICATION.md)
for the complete contract and acceptance cases.
