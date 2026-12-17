import { test } from "node:test";
import assert from "node:assert/strict";
import { createWorld, transparentSend, shield, shieldedSend, shieldedBalance, outsiderView, selfView } from "../sim.js";

test("transparent transfer is fully public to outsiders", () => {
  const w = createWorld();
  transparentSend(w, "Ani", "Budi", 30);
  const v = outsiderView(w);
  assert.equal(v.transparentBalances.Ani, 70);
  assert.deepEqual(v.transparentHistory, [{ from: "Ani", to: "Budi", amount: 30 }]);
});

test("shielding moves value into pool; outsider sees total, not ownership", () => {
  const w = createWorld();
  shield(w, "Ani", 40);
  const v = outsiderView(w);
  assert.equal(v.poolTotal, 40);
  assert.equal(v.shieldedOwnership, null);
  assert.equal(selfView(w, "Ani").shieldedBalance, 40);
});

test("shielded transfer hides parties and amount; pool total unchanged", () => {
  const w = createWorld();
  shield(w, "Ani", 40);
  shieldedSend(w, "Ani", "Citra", 25);
  assert.equal(shieldedBalance(w, "Ani"), 15);
  assert.equal(shieldedBalance(w, "Citra"), 25);
  const v = outsiderView(w);
  assert.equal(v.poolTotal, 40);
  const last = v.shieldedHistory.at(-1);
  assert.equal(last.amount, null);
  assert.equal(last.party, null);
});

test("overspending is rejected in both modes", () => {
  const w = createWorld();
  assert.throws(() => transparentSend(w, "Citra", "Ani", 1));
  shield(w, "Budi", 10);
  assert.throws(() => shieldedSend(w, "Budi", "Ani", 11));
  assert.throws(() => shield(w, "Ani", 101));
});
