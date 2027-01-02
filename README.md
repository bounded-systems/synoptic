# synoptic — the site-build engine

The validation layers live **here**, not in each site. A site declares its
artifacts in `synoptic.config.json`; `synoptic validate` runs the right
[conformance-kit](https://github.com/bounded-systems/conformance-kit) gate at each
layer, in order, trusting the layer below (see `LAYERS.md`). Change the pipeline
once, every site updates — derive, not copy.

```
0 proof   1 tokens   2 json-ld   3 markdown   4 website
          grounding  shacl       prose+scope  axe
```

`validate.mjs` runs layers 1 to 4. Their config keys are `tokens`, `jsonld`, `markdown`
and `website`. The website layer runs axe unless the config lists other `gates`.

## Use (from a site)

```jsonc
// synoptic.config.json
{ "site": "bounded.tools",
  "layers": {
    "tokens":   { "tokens": "content/strings.json", "grounding": "data/audit/grounding.json" },
    "markdown": { "proseCorpus": "prose-corpus.json", "docCorpus": "doc-corpus.json" },
    "website":  { "dist": "dist" } } }
```

The package is not published. Clone this repository and
[conformance-kit](https://github.com/bounded-systems/conformance-kit) next to the
site, then run from the site:

```sh
(cd ../conformance-kit && npm install)
export CK_GATES="$PWD/../conformance-kit/gates"
node ../synoptic/validate.mjs            # report
node ../synoptic/validate.mjs --strict   # exit 1 when a gate fails
```

A layer that is not in the config, or a gate that is not in the kit, is printed as
skipped and does not fail the run.

`validate.mjs` runs conformance-kit's gates. Other checks are separate scripts in
this repository, such as `secret-scan.mjs`, `coverage.mjs`, `contrast.mjs` and
`reflow.mjs`. Sites stay thin — content
+ config. `bounded.tools` and `bdelanghe/site` consume the same engine, so neither
one's quirks drive the checks.
