"use client";

import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { createMatch, GOAL_HALF, GOAL_X, reteam, step, type Match } from "@/lib/match";
import { total, type Player, type Split } from "@/lib/teams";
import { Cyl, type V3 } from "./primitives";
import { netTexture, numberTexture } from "./textures";

const HEIGHT = 0.47;
const BALL = 0.034;

const SKINS = ["#e0a883", "#c98d66", "#edbd9b", "#b57a55"];
const HAIRS = ["#231813", "#4a2f1e", "#15120f", "#6b4a2c", "#2d1e17"];
const KITS = [
  { shirt: "#f4f3ec", trim: "#c42f40", shorts: "#f4f3ec", socks: "#f4f3ec", keeper: "#f2b84b" },
  { shirt: "#1c1e24", trim: "#e6e4da", shorts: "#1c1e24", socks: "#1c1e24", keeper: "#e06a2c" },
];

/** Tek renge boyanmış, yerine oturtulmuş parça. Parçalar tek geometride birleşir. */
function part(g: THREE.BufferGeometry, color: string, at: V3, scale: V3 = [1, 1, 1], rot: V3 = [0, 0, 0]) {
  g.applyMatrix4(
    new THREE.Matrix4().compose(new THREE.Vector3(...at), new THREE.Quaternion().setFromEuler(new THREE.Euler(...rot)), new THREE.Vector3(...scale)),
  );
  const c = new THREE.Color(color);
  const n = g.attributes.position.count;
  const colors = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) c.toArray(colors, i * 3);
  g.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  return g;
}

const ball = () => new THREE.SphereGeometry(1, 18, 14);
const tube = (top: number, bottom: number, h: number) => new THREE.CylinderGeometry(top, bottom, h, 16);

/** Boyu 1 birim olan futbolcu. +z yönüne bakar; kol ve bacaklar eklem noktasından sarkar. */
function buildBody(team: number, keeper: boolean, skin: string, hair: string) {
  const kit = KITS[team];
  const shirt = keeper ? kit.keeper : kit.shirt;
  const trunk = mergeGeometries([
    part(tube(0.118, 0.092, 0.25), shirt, [0, 0.675, 0], [1, 1, 0.64]),
    part(ball(), shirt, [0, 0.795, 0], [0.124, 0.04, 0.078]),
    part(tube(0.094, 0.1, 0.1), kit.shorts, [0, 0.52, 0], [1, 1, 0.72]),
    part(tube(0.0945, 0.0945, 0.012), kit.trim, [0, 0.566, 0], [1, 1, 0.71]),
    part(tube(0.048, 0.052, 0.014), kit.trim, [0, 0.829, 0]),
    part(tube(0.037, 0.04, 0.07), skin, [0, 0.845, 0]),
    part(ball(), skin, [0, 0.925, 0.004], [0.07, 0.085, 0.076]),
    part(ball(), skin, [0, 0.915, 0.082], [0.012, 0.016, 0.014]),
    part(ball(), hair, [0, 0.95, -0.012], [0.076, 0.07, 0.078]),
    part(ball(), hair, [0, 0.985, 0.032], [0.056, 0.026, 0.045]),
    ...[-1, 1].flatMap((s) => [
      part(ball(), skin, [s * 0.071, 0.918, 0.004], [0.012, 0.02, 0.014]),
      part(ball(), "#17120f", [s * 0.027, 0.932, 0.073], [0.0085, 0.011, 0.007]),
    ]),
  ]);
  const arm = mergeGeometries([
    part(ball(), shirt, [0, -0.005, 0], [0.046, 0.046, 0.046]),
    part(tube(0.044, 0.046, 0.13), shirt, [0, -0.065, 0]),
    part(tube(0.0475, 0.0475, 0.012), kit.trim, [0, -0.127, 0]),
    part(tube(0.028, 0.026, 0.07), keeper ? shirt : skin, [0, -0.16, 0]),
    part(ball(), keeper ? shirt : skin, [0, -0.19, 0], [0.028, 0.028, 0.028]),
    part(tube(0.026, 0.021, 0.13), keeper ? shirt : skin, [0, -0.222, 0.056], [1, 1, 1], [-1.05, 0, 0]),
    part(ball(), keeper ? "#f4f3ec" : skin, [0, -0.258, 0.118], keeper ? [0.036, 0.036, 0.036] : [0.025, 0.025, 0.03]),
  ]);
  const thigh = mergeGeometries([
    part(tube(0.058, 0.066, 0.15), kit.shorts, [0, -0.06, 0]),
    part(tube(0.048, 0.037, 0.14), skin, [0, -0.165, 0]),
    part(ball(), skin, [0, -0.23, 0.002], [0.038, 0.038, 0.038]),
  ]);
  const shin = mergeGeometries([
    part(tube(0.036, 0.04, 0.08), kit.socks, [0, -0.05, 0]),
    part(ball(), kit.socks, [0, -0.085, -0.008], [0.041, 0.06, 0.043]),
    part(tube(0.04, 0.027, 0.13), kit.socks, [0, -0.145, 0]),
    part(tube(0.0385, 0.0385, 0.016), kit.trim, [0, -0.02, 0]),
    part(ball(), "#c42f40", [0, -0.232, 0.03], [0.034, 0.026, 0.066]),
  ]);
  return { trunk, arm, thigh, shin };
}

const cache = new Map<string, ReturnType<typeof buildBody>>();
function bodyFor(team: number, keeper: boolean, i: number) {
  const s = i % SKINS.length;
  const h = (i * 3) % HAIRS.length;
  const key = `${team}${keeper}${s}${h}`;
  if (!cache.has(key)) cache.set(key, buildBody(team, keeper, SKINS[s], HAIRS[h]));
  return cache.get(key)!;
}

type Joints = Record<"root" | "armL" | "armR" | "legL" | "legR" | "kneeL" | "kneeR", THREE.Object3D | null>;

function Footballer({ index, rating, split, match }: { index: number; rating: number; split: Split; match: Match }) {
  const team = split.a.includes(index) ? 0 : 1;
  const slot = (team ? split.b : split.a).indexOf(index);
  const body = bodyFor(team, slot === 0, index);
  const number = useMemo(() => numberTexture([1, 4, 5, 8, 6, 10, 9][slot], team === 0 && slot > 0 ? "#1c1e24" : "#f4f3ec"), [slot, team]);
  const material = useMemo(() => new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.7 }), []);
  const j = useRef<Joints>({ root: null, armL: null, armR: null, legL: null, legR: null, kneeL: null, kneeR: null });
  const phase = useRef(index);

  useFrame(({ clock }, rawDt) => {
    const { root, armL, armR, legL, legR, kneeL, kneeR } = j.current;
    if (!root || !armL || !armR || !legL || !legR || !kneeL || !kneeR) return;
    const dt = Math.min(rawDt, 0.05);
    const p = match.players[index];
    const speed = Math.hypot(p.vx, p.vz);
    const run = Math.min(speed / 0.55, 1);
    phase.current += dt * (2 + speed * 15);
    const a = phase.current;
    const ease = 1 - Math.exp(-dt * 22);
    const go = (o: THREE.Object3D, axis: "x" | "z", v: number) => (o.rotation[axis] += (v - o.rotation[axis]) * ease);

    const party = match.party > 0 && p.team === match.scorer;
    const saving = slot === 0 && !!match.flight?.shot && match.flight.to[0] * p.x > 0;
    const windup = match.owner === index && match.party <= 0 && match.hold < 0.16;
    const breath = Math.sin(clock.elapsedTime * 2 + index) * 0.04;

    const jump = party ? Math.abs(Math.sin(clock.elapsedTime * 6 + index)) * 0.09 : 0;
    root.position.set(p.x, Math.abs(Math.cos(a)) * 0.012 * run + jump, p.z);
    root.rotation.order = "YXZ";
    root.rotation.y = p.face;
    go(root, "x", run * 0.16);
    // Kaleci şuta doğru yana uzanır.
    const side = p.vx * Math.cos(p.face) - p.vz * Math.sin(p.face);
    go(root, "z", saving ? THREE.MathUtils.clamp(-side * 1.1, -0.95, 0.95) : 0);

    const stride = Math.sin(a) * 0.85 * run;
    go(legL, "x", stride);
    go(kneeL, "x", 0.08 + Math.max(0, -Math.cos(a)) * 1.35 * run);
    go(legR, "x", windup ? 0.85 : p.kick > 0.1 ? -1.15 : -stride);
    go(kneeR, "x", windup ? 1.1 : p.kick > 0.1 ? 0.05 : 0.08 + Math.max(0, Math.cos(a)) * 1.35 * run);
    const up = party || saving;
    go(armL, "x", up ? -2.7 : -stride * 0.9 + breath);
    go(armR, "x", up ? -2.7 : stride * 0.9 + breath);
    const open = up ? 0.25 : slot === 0 ? 0.5 : p.kick > 0.1 || windup ? 0.75 : 0.16;
    go(armL, "z", -open);
    go(armR, "z", open);
  });

  const set = (k: keyof Joints) => (o: THREE.Object3D | null) => void (j.current[k] = o);
  return (
    <group ref={set("root")}>
      {/* Güçlü oyuncu biraz daha iri. */}
      <group scale={HEIGHT * (0.9 + rating * 0.016)}>
        <mesh geometry={body.trunk} material={material} castShadow receiveShadow />
        <mesh position={[0, 0.7, -0.0745]} rotation={[0.06, Math.PI, 0]}>
          <planeGeometry args={[0.12, 0.12]} />
          <meshStandardMaterial map={number} transparent roughness={0.7} polygonOffset polygonOffsetFactor={-2} />
        </mesh>
        {([["armL", -1], ["armR", 1]] as const).map(([k, s]) => (
          <mesh key={k} ref={set(k)} geometry={body.arm} material={material} position={[s * 0.138, 0.785, 0]} castShadow />
        ))}
        {([["legL", "kneeL", -1], ["legR", "kneeR", 1]] as const).map(([k, n, s]) => (
          <group key={k} ref={set(k)} position={[s * 0.052, 0.49, 0]}>
            <mesh geometry={body.thigh} material={material} castShadow />
            <mesh ref={set(n)} geometry={body.shin} material={material} position-y={-0.235} castShadow />
          </group>
        ))}
      </group>
    </group>
  );
}

/** On iki siyah beneği ikosahedronun köşelerine düşen klasik top. */
function ballGeometry() {
  const g = new THREE.IcosahedronGeometry(BALL, 9);
  const t = (1 + Math.sqrt(5)) / 2;
  const tips = [-1, 1].flatMap((a) => [-t, t].flatMap((b) => [[0, a, b], [a, b, 0], [b, 0, a]])).map(([x, y, z]) => new THREE.Vector3(x, y, z).normalize());
  const pos = g.attributes.position;
  const colors = new Float32Array(pos.count * 3);
  const c = new THREE.Vector3();
  const v = new THREE.Vector3();
  for (let i = 0; i < pos.count; i += 3) {
    c.set(0, 0, 0);
    for (let k = 0; k < 3; k++) c.add(v.fromBufferAttribute(pos, i + k));
    c.normalize();
    colors.fill(tips.some((n) => n.dot(c) > 0.935) ? 0.02 : 1, i * 3, i * 3 + 9);
  }
  g.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  return g;
}

function Goal({ side }: { side: 1 | -1 }) {
  const h = 0.36;
  const depth = 0.19;
  const w = GOAL_HALF * 2;
  const nets = useMemo(() => ({ side: netTexture(depth, h), back: netTexture(w, h), top: netTexture(depth, w) }), [w]);
  const net = (k: keyof typeof nets) => <meshBasicMaterial map={nets[k]} transparent opacity={0.75} side={THREE.DoubleSide} depthWrite={false} />;
  return (
    <group position-x={GOAL_X * side} rotation-y={side === 1 ? 0 : Math.PI}>
      {[-GOAL_HALF, GOAL_HALF].map((z) => (
        <group key={z}>
          <Cyl r={0.014} h={h} color="#ffffff" position={[0, h / 2, z]} seg={12} />
          <Cyl r={0.007} h={h} color="#e8e8e8" position={[depth, h / 2, z]} seg={8} />
          <Cyl r={0.007} h={depth} color="#e8e8e8" position={[depth / 2, h, z]} rotation-z={Math.PI / 2} seg={8} />
          <mesh position={[depth / 2, h / 2, z]}>
            <planeGeometry args={[depth, h]} />
            {net("side")}
          </mesh>
        </group>
      ))}
      <Cyl r={0.014} h={w + 0.028} color="#ffffff" position={[0, h, 0]} rotation-x={Math.PI / 2} seg={12} />
      <mesh position={[depth, h / 2, 0]} rotation-y={Math.PI / 2}>
        <planeGeometry args={[w, h]} />
        {net("back")}
      </mesh>
      <mesh position={[depth / 2, h, 0]} rotation-x={Math.PI / 2}>
        <planeGeometry args={[depth, w]} />
        {net("top")}
      </mesh>
    </group>
  );
}

export function FootballMatch({ players, split }: { players: Player[]; split: Split }) {
  const edge = total(players, split.a) - total(players, split.b);
  const match = useRef<Match>(null);
  match.current ??= createMatch(split.a, split.b, edge);
  const seen = useRef(split);
  const ref = useRef<THREE.Mesh>(null);
  const geometry = useMemo(ballGeometry, []);
  const roll = useMemo(() => ({ axis: new THREE.Vector3(), q: new THREE.Quaternion() }), []);

  // Maçı ilerletir; oyuncular yeni yerlerini aynı durumdan okur.
  useFrame((_, rawDt) => {
    const m = match.current!;
    if (seen.current !== split) {
      seen.current = split;
      reteam(m, split.a, split.b, edge);
    }
    step(m, Math.min(rawDt, 0.05));
    const o = ref.current;
    if (!o) return;
    const dx = m.ball.x - o.position.x;
    const dz = m.ball.z - o.position.z;
    const d = Math.hypot(dx, dz);
    if (d > 0.0005) o.quaternion.premultiply(roll.q.setFromAxisAngle(roll.axis.set(dz / d, 0, -dx / d), d / BALL));
    o.position.set(m.ball.x, m.ball.y + BALL, m.ball.z);
  });

  return (
    <group>
      <mesh ref={ref} geometry={geometry} castShadow>
        <meshStandardMaterial vertexColors roughness={0.4} />
      </mesh>
      {players.map((p, i) => (
        <Footballer key={p.name} index={i} rating={p.rating} split={split} match={match.current!} />
      ))}
      <Goal side={1} />
      <Goal side={-1} />
    </group>
  );
}
