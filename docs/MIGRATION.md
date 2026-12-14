# Knowledge Object identifiers

The five short identifiers remain unchanged. Each JSON-LD `@id` uses the
GitHub URL for its source directory. The Assembly now uses the
[repository URL](https://github.com/kgrid-objects/knowledge-assembly-exemplar) itself. For each other object, append its directory
path to `https://github.com/kgrid-objects/knowledge-assembly-exemplar/tree/main/` without a trailing slash.

| Identifier | Previous directory | Current source |
| --- | --- | --- |
| KAE-1-KO-1 | `knowledge-objects/discounted-merchandise-price/` | [discounted-merchandise-price](../packages/discounted-merchandise-price/README.md) |
| KAE-1-KO-2 | `knowledge-objects/shipping-charge-to-customer/` | [shipping-charge-to-customer](../packages/shipping-charge-to-customer/README.md) |
| KAE-1-KO-3 | `knowledge-objects/sales-tax/` | [sales-tax](../packages/sales-tax/README.md) |
| KAE-1-KO-4 | `knowledge-objects/total-customer-payment/` | [total-customer-payment](../packages/total-customer-payment/README.md) |
| KAE-1-KO-5 | `knowledge-objects/retailer-profit/` | [Repository root](../README.md) |

The four current source directories are under `packages/` and retain their
original names. External references to the old URLs need updating. This
migration does not create redirects. Future moves can change these URIs again.
