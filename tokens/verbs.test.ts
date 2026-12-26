// deriveRoot (verbs.ts): the fluid root font-size must be real CSS, with the constants filled in,
// and must match the committed examples/dimensions.derived.json that build.ts regenerates.
// Run: deno test --allow-read --allow-write --allow-run --allow-env
import { assertEquals } from "jsr:@std/assert@^1";
import { deriveRoot } from "./verbs.ts";

Deno.test("deriveRoot(true) — the clamp() carries numbers, not template text", () => {
  assertEquals(deriveRoot(true).$css, "clamp(1rem, 0.5rem + 0.5vw, 1.25rem)");
});

Deno.test("deriveRoot(true) — matches the committed examples/dimensions.derived.json $root", () => {
  const committed = JSON.parse(Deno.readTextFileSync(new URL("examples/dimensions.derived.json", import.meta.url)));
  assertEquals(deriveRoot(true).$css, committed.dimension.$root.$css);
});
