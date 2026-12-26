// ledger.mjs (repo root): a `derived` chain that loops back on itself is never grounded,
// so it is flagged as LAUNDERING and the ledger exits non-zero.
// Run: deno test --allow-read --allow-write --allow-run --allow-env
import { assert, assertEquals, assertMatch } from "jsr:@std/assert@^1";

const ledger = async (model: unknown) => {
  const dir = Deno.makeTempDirSync();
  Deno.writeTextFileSync(`${dir}/model.json`, JSON.stringify(model));
  const o = await new Deno.Command(Deno.execPath(), { args: ["run", "--allow-read", new URL("../ledger.mjs", import.meta.url).pathname, `${dir}/model.json`] }).output();
  return { code: o.code, out: new TextDecoder().decode(o.stdout) + new TextDecoder().decode(o.stderr) };
};

Deno.test("ledger — a derived cycle (a from b, b from a) is laundering, exit 1", async () => {
  const r = await ledger({ a: { grounds: "derived", from: "b" }, b: { grounds: "derived", from: "a" } });
  assertEquals(r.code, 1, r.out);
  assertMatch(r.out, /LAUNDERING \(2\)/);
});

Deno.test("ledger — a self-derived claim (a from a) is laundering, exit 1", async () => {
  const r = await ledger({ a: { grounds: "derived", from: "a" } });
  assertEquals(r.code, 1, r.out);
  assertMatch(r.out, /cycle/);
});

Deno.test("ledger — a chain ending in a signed axiom is not laundering, exit 0", async () => {
  const r = await ledger({ a: { grounds: "derived", from: "b" }, b: { grounds: "signed-axiom" } });
  assertEquals(r.code, 0, r.out);
  assert(!/LAUNDERING/.test(r.out), r.out);
});
