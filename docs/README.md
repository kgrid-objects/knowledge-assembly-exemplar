# Retailer Profit Knowledge Assembly documentation

- [Inputs, output and validation](INPUTS_AND_OUTPUT.md)
- [Computational specification](SPECIFICATION.md)
- [Library service specification](LIBRARY_SERVICE_SPECIFICATION.md)
- [Web interface service specification](WEB_INTERFACE_SERVICE_SPECIFICATION.md)
- [Web interface setup and deployment](../web-interface/README.md)
- [Google Colab setup and calculation notebook](retailer_profit_colab.ipynb)

## Installing and packaging

The four dependency KO folders must be available in `packages/` when
installing from source. They are declared as local `file:` dependencies.
The package's `.npmrc` installs them as copies rather than symlinks, including
their runtime dependencies. Run `npm ci` again after changing a dependency KO.
`npm pack` bundles the four KOs so archive consumers do not need those source
folders.

## Metadata

Open the [Assembly information page](https://kgrid-objects.github.io/knowledge-assembly-exemplar/) to explore the Knowledge Objects and services.

[ko-metadata.json](../ko-metadata.json), [codemeta-metadata.json](../metadata/codemeta-metadata.json), and
[domain-metadata.json](../metadata/domain-metadata.json) describe the knowledge assembly,
software, and domain metadata, respectively. The domain metadata is currently
an empty placeholder.

The assembly's `koio:hasKnowledge` contains a `koio:KnowledgeSet` referencing
the four dependency KOs and a separate `koio:Knowledge` item describing the
retailer-profit formula implemented by the assembly.

See the [GitHub identifier migration table](MIGRATION.md) for the five original and current locations.
