# Browser gates run on WebKit (tezcatl), not Chromium

Gates that need a real browser (`axe`, `lighthouse`) run against **tezcatl** — the
org's headless **WebKit** renderer, packaged as a Nix flake
([`bdelanghe/tezcatl-flake`](https://github.com/bdelanghe/tezcatl-flake)) — not
Playwright/Chromium. One engine, one browser, built and pinned like everything else.

- **The kit already supports it.** `axe-gate.mjs` takes `$AXE_RUNNER=tezcatl`; it
  injects `axe.min.js` into a tezcatl-rendered page (`$AXE_TEZCATL_WAIT` ms to
  settle). Chromium/Playwright is only the fallback default.
- **tezcatl is WebKit + macOS-native**, so browser gates run on a **Mac of your own**
  with the flake in scope. Hosted Macs are not used, and a self-hosted runner must
  never run a public repo's pull requests:
  ```yaml
  runs-on: [self-hosted, macOS, ARM64]
  steps:
    - uses: DeterminateSystems/nix-installer-action
    - run: nix run github:bdelanghe/tezcatl-flake -- --version   # provision tezcatl
    - run: AXE_RUNNER=tezcatl node .conformance-kit/gates/axe-gate.mjs dist
  ```
- **In `site-ci.yml`** the `browser: true` path stops with an error: it has no Mac to
  run on. Until it has one, run the browser gates on a Mac yourself, as above.

Why WebKit and not Chromium: it's the org's own renderer (auditable, pinned via the
flake's lock), it matches Safari/WebKit reality, and it keeps the toolchain Nix-pure
instead of pulling a large vendor browser binary at CI time.
