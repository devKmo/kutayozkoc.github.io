import assert from "node:assert/strict";
import { test } from "node:test";
import { createMatch, reteam, step } from "./match.ts";

const A = [0, 1, 2, 3, 4, 5, 6];
const B = [7, 8, 9, 10, 11, 12, 13];
const seeded = (s: number) => () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;

function play(edge: number, minutes: number) {
  const m = createMatch(A, B, edge, seeded(11));
  let passes = 0;
  let last = m.owner;
  for (let i = 0; i < minutes * 3600; i++) {
    step(m, 1 / 60);
    if (m.owner >= 0 && m.owner !== last) [passes, last] = [passes + 1, m.owner];
    for (const p of m.players) assert.ok(Math.abs(p.x) <= 1.88 && Math.abs(p.z) <= 1.22, "oyuncu sahada kalmalı");
    assert.ok(Math.abs(m.ball.x) <= 2.1 && Math.abs(m.ball.z) <= 1.4 && m.ball.y >= 0, "top masada kalmalı");
  }
  return { m, passes };
}

test("maç akar: pas yapılır, iki takım da gol atar", () => {
  const { m, passes } = play(0, 15);
  console.log(m.score, passes);
  assert.ok(passes > 200);
  assert.ok(m.score[0] > 3 && m.score[1] > 3);
});

test("güçlü takım daha çok gol atar", () => {
  const { m } = play(14, 30);
  console.log(m.score);
  assert.ok(m.score[0] > m.score[1]);
});

test("kadro değişince skor sıfırlanır ve oyuncular takım değiştirir", () => {
  const { m } = play(0, 3);
  reteam(m, B, A, 0);
  assert.deepEqual(m.score, [0, 0]);
  assert.equal(m.players[7].team, 0);
  for (let i = 0; i < 600; i++) step(m, 1 / 60);
  assert.ok(m.players.every((p) => Number.isFinite(p.x + p.z)));
});
