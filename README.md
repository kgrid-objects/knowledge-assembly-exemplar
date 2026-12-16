# Retailer Profit Knowledge Assembly

This example calculates profit before overhead for a retail order. It shows how
one Knowledge Object, the **Assembly** (KAE-1-KO-5), calls four others and uses
their results in a final calculation.

**[View the Knowledge Assembly information page](https://kgrid-objects.github.io/knowledge-assembly-exemplar/)**

[![Open In Colab](https://colab.research.google.com/assets/colab-badge.svg)](https://colab.research.google.com/github/kgrid-objects/knowledge-assembly-exemplar/blob/main/docs/retailer_profit_colab.ipynb)

Use the [Colab notebook](docs/retailer_profit_colab.ipynb) to set up and run
the assembly in a browser without installing Node.js locally.

## Quick start

With Node.js 22 or newer, run these commands from the cloned repository root.

```sh
npm ci
npm test
```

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

See [inputs and output](docs/INPUTS_AND_OUTPUT.md) for units, valid ranges and precision.

## How the Assembly works

1. [Discounted Merchandise Price](packages/discounted-merchandise-price/README.md) calculates the price after discount.
2. [Shipping Charge](packages/shipping-charge-to-customer/README.md) and [Sales Tax](packages/sales-tax/README.md) each use that price.
3. [Total Customer Payment](packages/total-customer-payment/README.md) adds the price, shipping charge and tax.

The Assembly subtracts tax, merchandise cost, shipping cost and the payment
processing fee from the customer payment. Each dependency is an independent
npm package in `packages/`. Run `npm ci` again after editing a dependency.

## Try the web interface

After the quick start, run the following commands and open the local URL
printed by Vite. The interface calls the same calculation as the example above.

```sh
cd web-interface
npm ci
npm run dev
```

See [web interface setup](web-interface/README.md) for supported Node.js versions,
tests and standalone builds.

## Explore the Assembly

- [Documentation](docs/README.md) covers specifications, packaging and metadata.
- [KO metadata](ko-metadata.json) describes the Assembly and identifies its four dependencies.
