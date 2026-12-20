/**
 * Masadaki halı saha maçı. Çizimden habersizdir: yalnızca kim nerede, top kimde
 * sorusunu yanıtlar. Sahanın ortası (0, 0), kaleler x = ±GOAL_X.
 */
export const GOAL_X = 1.93;
export const GOAL_HALF = 0.36;
const SIDE = 1.15;

/** Kaleci, iki defans, iki orta saha, iki forvet. İlk takım +x yönüne oynar. */
const SLOTS: [number, number][] = [
  [-1.8, 0], [-1.2, -0.45], [-1.2, 0.45], [-0.62, -0.75], [-0.62, 0.75], [-0.2, -0.32], [-0.2, 0.32],
];

export type Footballer = {
  team: 0 | 1;
  slot: number;
  x: number;
  z: number;
  vx: number;
  vz: number;
  /** Baktığı yön, radyan. 0: +z. */
  face: number;
  /** Vuruştan sonra ayağın havada kaldığı süre. */
  kick: number;
};

type Flight = {
  from: [number, number, number];
  to: [number, number, number];
  t: number;
  time: number;
  lift: number;
  /** Topu alacak oyuncu; gol olacaksa -1. */
  next: number;
  shot: boolean;
};

export type Match = {
  players: Footballer[];
  ball: { x: number; y: number; z: number };
  owner: number;
  hold: number;
  flight: Flight | null;
  /** Gol sevinci için kalan süre ve golü atan takım. */
  party: number;
  scorer: 0 | 1;
  score: [number, number];
  /** İlk takımın güç farkı. */
  edge: number;
  random: () => number;
};

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const dir = (team: number) => (team === 0 ? 1 : -1);

export function createMatch(a: number[], b: number[], edge = 0, random = Math.random): Match {
  const players: Footballer[] = [];
  [a, b].forEach((ids, team) =>
    ids.forEach((id, slot) => {
      const d = dir(team);
      players[id] = { team: team as 0 | 1, slot, x: SLOTS[slot][0] * d, z: SLOTS[slot][1], vx: 0, vz: 0, face: (d * Math.PI) / 2, kick: 0 };
    }),
  );
  const m: Match = { players, ball: { x: 0, y: 0, z: 0 }, owner: a[5], hold: 1, flight: null, party: 0, scorer: 0, score: [0, 0], edge, random };
  kickOff(m, 0);
  return m;
}

const find = (m: Match, team: number, slot: number) => m.players.findIndex((p) => p.team === team && p.slot === slot);

function kickOff(m: Match, team: 0 | 1) {
  m.ball = { x: 0, y: 0, z: 0 };
  m.flight = null;
  m.party = 0;
  m.owner = find(m, team, 5);
  m.hold = 1.6;
}

/** Kadrolar değişince herkes koşarak yeni yerine geçer, maç baştan başlar. */
export function reteam(m: Match, a: number[], b: number[], edge: number) {
  [a, b].forEach((ids, team) => ids.forEach((id, slot) => Object.assign(m.players[id], { team, slot })));
  m.edge = edge;
  m.score = [0, 0];
  kickOff(m, 0);
}

function send(m: Match, to: [number, number, number], speed: number, lift: number, next: number, shot: boolean) {
  const { x, y, z } = m.ball;
  m.players[m.owner].kick = 0.35;
  const far = Math.hypot(to[0] - x, to[2] - z);
  m.flight = { from: [x, y, z], to, t: 0, time: Math.max(0.25, far / speed), lift, next, shot };
  m.owner = -1;
}

function decide(m: Match) {
  const me = m.players[m.owner];
  const d = dir(me.team);
  const skill = clamp(m.edge * d * 0.012, -0.16, 0.16);
  const goalGap = GOAL_X - me.x * d;
  if (me.slot > 0 && goalGap < 1.25 && m.random() < 0.75) {
    const z = (m.random() * 2 - 1) * (GOAL_HALF - 0.07);
    const goal = m.random() < 0.42 + skill;
    if (goal) send(m, [(GOAL_X + 0.1) * d, 0.04 + m.random() * 0.14, z], 2.6, 0.06, -1, true);
    else send(m, [(GOAL_X - 0.12) * d, 0.1, z], 2.4, 0.05, find(m, 1 - me.team, 0), true);
    return;
  }
  // Boştaki ve öndeki arkadaş daha çok tercih edilir.
  let best = -1;
  let top = -Infinity;
  m.players.forEach((p, i) => {
    if (i === m.owner || p.team !== me.team || p.slot === 0) return;
    const far = Math.hypot(p.x - me.x, p.z - me.z);
    const free = Math.min(...m.players.filter((o) => o.team !== me.team).map((o) => Math.hypot(o.x - p.x, o.z - p.z)));
    const s = (p.x - me.x) * d * 0.5 + Math.min(free, 0.6) - Math.abs(far - 0.8) * 0.5 + m.random() * 0.9;
    if (s > top) [top, best] = [s, i];
  });
  let next = best;
  if (m.random() > 0.8 + skill) {
    // Pas arası: hedefe en yakın rakip topu kapar.
    let near = Infinity;
    m.players.forEach((o, i) => {
      if (o.team === me.team || o.slot === 0) return;
      const g = Math.hypot(o.x - m.players[best].x, o.z - m.players[best].z);
      if (g < near) [near, next] = [g, i];
    });
  }
  const p = m.players[next];
  const lead = next === best ? 0.18 * d : 0;
  const x = clamp(p.x + lead, -1.75, 1.75);
  const z = clamp(p.z, -SIDE, SIDE);
  const long = Math.hypot(x - me.x, z - me.z) > 1.2;
  send(m, [x, 0, z], 1.55, long ? 0.38 : 0.015, next, false);
}

function target(m: Match, p: Footballer, i: number, chaser: number): [number, number, number] {
  const d = dir(p.team);
  const { ball, flight } = m;
  if (p.slot === 0) {
    const diving = flight?.shot && flight.to[0] * d < 0;
    return [-1.8 * d, diving ? flight.to[2] : clamp(ball.z * 0.35, -0.24, 0.24), diving ? 1.3 : 0.5];
  }
  if (m.party > 0) {
    if (p.team !== m.scorer) return [SLOTS[p.slot][0] * d, SLOTS[p.slot][1], 0.35];
    return [0.95 * d + SLOTS[p.slot][0] * 0.3 * d, 0.75 + SLOTS[p.slot][1] * 0.35, 0.75];
  }
  if (i === m.owner) return [p.x + d * 0.5, p.z + clamp(-p.z, -0.2, 0.2), m.hold > 1.2 ? 0 : 0.42];
  if (flight && flight.next === i) return [flight.to[0], flight.to[2], 0.95];
  if (i === chaser) return [ball.x - d * 0.16, ball.z, 0.6];
  const holder = m.owner >= 0 ? m.owner : (flight?.next ?? -1);
  const push = holder >= 0 && m.players[holder].team === p.team ? 0.42 : 0.02;
  const x = SLOTS[p.slot][0] * d + ball.x * 0.5 + push * d;
  return [clamp(x, -1.6, 1.6), clamp(SLOTS[p.slot][1] + ball.z * 0.25, -SIDE, SIDE), 0.62];
}

export function step(m: Match, dt: number) {
  const { ball, players } = m;

  if (m.party > 0) {
    m.party -= dt;
    if (m.party <= 0) kickOff(m, (1 - m.scorer) as 0 | 1);
  } else if (m.owner >= 0) {
    m.hold -= dt;
    if (m.hold <= 0) decide(m);
  }

  // Topu kovalayan: topa en yakın rakip.
  const holder = m.owner >= 0 ? m.owner : (m.flight?.next ?? -1);
  let chaser = -1;
  let near = Infinity;
  if (holder >= 0)
    players.forEach((p, i) => {
      if (p.team === players[holder].team || p.slot === 0) return;
      const g = Math.hypot(p.x - ball.x, p.z - ball.z);
      if (g < near) [near, chaser] = [g, i];
    });

  players.forEach((p, i) => {
    const [tx, tz, pace] = target(m, p, i, chaser);
    let dx = tx - p.x;
    let dz = tz - p.z;
    const far = Math.hypot(dx, dz);
    const speed = far < 0.02 ? 0 : Math.min(pace * (far > 1 ? 1.6 : 1), far * 4);
    dx = far ? (dx / far) * speed : 0;
    dz = far ? (dz / far) * speed : 0;
    // Kimse kimsenin içinden geçmesin.
    players.forEach((o, j) => {
      if (i === j) return;
      const ox = p.x - o.x;
      const oz = p.z - o.z;
      const gap = Math.hypot(ox, oz) || 0.001;
      if (gap < 0.2) {
        dx += (ox / gap) * (0.2 - gap) * 5;
        dz += (oz / gap) * (0.2 - gap) * 5;
      }
    });
    const k = 1 - Math.exp(-dt * 7);
    p.vx += (dx - p.vx) * k;
    p.vz += (dz - p.vz) * k;
    p.x = clamp(p.x + p.vx * dt, -1.88, 1.88);
    p.z = clamp(p.z + p.vz * dt, -1.22, 1.22);
    p.kick = Math.max(0, p.kick - dt);
    // Koşarken gittiği yöne, dururken topa bakar.
    const moving = Math.hypot(p.vx, p.vz) > 0.16 && p.slot > 0;
    const want = moving ? Math.atan2(p.vx, p.vz) : Math.atan2(ball.x - p.x, ball.z - p.z);
    const turn = Math.atan2(Math.sin(want - p.face), Math.cos(want - p.face));
    p.face += turn * (1 - Math.exp(-dt * 9));
  });

  const f = m.flight;
  if (f) {
    f.t = Math.min(1, f.t + dt / f.time);
    const e = f.shot ? f.t : 1 - (1 - f.t) ** 1.5;
    ball.x = f.from[0] + (f.to[0] - f.from[0]) * e;
    ball.z = f.from[2] + (f.to[2] - f.from[2]) * e;
    ball.y = f.from[1] + (f.to[1] - f.from[1]) * e + Math.sin(Math.PI * e) * f.lift;
    if (f.t >= 1) {
      m.flight = null;
      if (f.next < 0) {
        m.scorer = ball.x > 0 ? 0 : 1;
        m.score[m.scorer]++;
        m.party = 3;
      } else {
        m.owner = f.next;
        m.hold = 0.55 + m.random() * 0.9;
      }
    }
  } else if (m.owner >= 0) {
    const p = players[m.owner];
    const k = 1 - Math.exp(-dt * 14);
    ball.x += (p.x + Math.sin(p.face) * 0.1 - ball.x) * k;
    ball.z += (p.z + Math.cos(p.face) * 0.1 - ball.z) * k;
    ball.y += (0 - ball.y) * k;
  } else {
    ball.y = Math.max(0, ball.y - dt * 0.5);
  }
}
