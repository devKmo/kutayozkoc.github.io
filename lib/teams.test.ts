import assert from "node:assert/strict";
import { test } from "node:test";
import { balance, reroll, samplePlayers, total, unfairSplit } from "./teams.ts";

test("bütün kadroları dener ve oyuncuları eksiksiz dağıtır", () => {
  const s = balance(samplePlayers);
  assert.equal(s.tried, 1716);
  assert.deepEqual([...s.a, ...s.b].sort((x, y) => x - y), samplePlayers.map((_, i) => i));
  assert.equal(s.diff, Math.abs(total(samplePlayers, s.a) - total(samplePlayers, s.b)));
});

test("iki takımda da mevki dağılımı aynıdır", () => {
  const s = balance(samplePlayers);
  for (const t of [s.a, s.b])
    assert.equal(t.map((i) => samplePlayers[i].pos).join(""), "KDDOOFF");
});

test("rastgele kadrolarda dengesiz dağılımdan asla kötü olmaz", () => {
  for (let n = 0; n < 50; n++) {
    const p = reroll(samplePlayers);
    assert.ok(balance(p).diff <= unfairSplit(p).diff);
  }
});

test("eksik kadroyu reddeder", () => {
  assert.throws(() => balance(samplePlayers.slice(1)));
});
