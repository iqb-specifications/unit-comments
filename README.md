[![License: CC0-1.0](https://img.shields.io/badge/License-CC0_1.0-lightgrey.svg)](http://creativecommons.org/publicdomain/zero/1.0/)

Unit-comments are an addendum to the data of an assessment unit. This repository contains the JSON Schema and the generated documentation for the specification.

Read more:

* [All specifications of IQB](https://iqb-specifications.github.io/) (German only)
* [Learn about TBA](https://iqb-berlin.github.io/tba-info/) (German only)
* [Verona-Interfaces](https://verona-interfaces.github.io/)

Change log: see releases.

## For developers

After modifying the spec, set a new version number in `$id` (2nd line in `unit-comments.schema.json`).

Validate schema and example files:

```
npm run validate-schema
```

Generate the HTML documentation:

```
npm run generate_docs
```

`body` contains HTML and must be sanitized by consumers before rendering. `createdAt` and `changedAt` use RFC 3339 `date-time` strings, and `itemUuids` use UUID strings.

After committing create a new release using the new version number as tag. This way, the new spec is accessible via w3id.org. Example:

```
https://w3id.org/iqb/spec/unit-comments/0.2
```
