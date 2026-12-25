# synoptic — the site-build engine

The validation layers live **here**, not in each site. A site declares its
artifacts in `synoptic.config.json`; `synoptic validate` runs the right
[conformance-kit](https://github.com/bounded-systems/conformance-kit) gate at each
layer, in order, trusting the layer below (see `LAYERS.md`). Change the pipeline
once, every site updates — derive, not copy.

```
0 proof   1 tokens   2 json-ld   3 markdown   4 website
          grounding  shacl       prose+scope  axe/structure
```

## Use (from a site)

```jsonc
// synoptic.config.json
{ "site": "bounded.tools",
  "layers": {
    "tokens":   { "tokens": "content/strings.json", "grounding": "data/audit/grounding.json" },
    "markdown": { "proseCorpus": "prose-corpus.json", "docCorpus": "doc-corpus.json" },
    "website":  { "dist": "dist" } } }
```

The package is not published. Clone this repository next to the site, then run
from the site:

```sh
node ../synoptic/validate.mjs            # report
node ../synoptic/validate.mjs --strict   # fail CI
```

The engine runs conformance-kit's gates, and ships four checks of its own: secret
scan, coverage, contrast and reflow. Sites stay thin — content
+ config. `bounded.tools` and `bdelanghe/site` consume the same engine, so neither
one's quirks drive the checks.
