"use client";

import { useFrame, type ThreeElements } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import type { Player, Split } from "@/lib/teams";
import { Box, Cyl, DARK, Soft, WOOD } from "./primitives";
import { mapTexture, pitchTexture } from "./textures";

function ElectricGuitar(p: ThreeElements["group"]) {
  const body = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(0, -0.52);
    s.bezierCurveTo(0.34, -0.54, 0.46, -0.3, 0.37, -0.08);
    s.bezierCurveTo(0.29, 0.08, 0.31, 0.16, 0.38, 0.35);
    s.bezierCurveTo(0.36, 0.45, 0.2, 0.36, 0.1, 0.2);
    s.lineTo(-0.1, 0.2);
    s.bezierCurveTo(-0.18, 0.4, -0.36, 0.58, -0.43, 0.46);
    s.bezierCurveTo(-0.41, 0.24, -0.28, 0.1, -0.35, -0.08);
    s.bezierCurveTo(-0.47, -0.3, -0.34, -0.54, 0, -0.52);
    return new THREE.ExtrudeGeometry(s, { depth: 0.07, bevelEnabled: true, bevelSize: 0.025, bevelThickness: 0.025, bevelSegments: 5, curveSegments: 24 });
  }, []);
  return (
    <group {...p}>
      <mesh geometry={body} castShadow>
        <meshPhysicalMaterial color="#a3262f" roughness={0.35} clearcoat={1} clearcoatRoughness={0.08} />
      </mesh>
      <Box size={[0.12, 1.15, 0.05]} color="#caa06a" position={[0, 0.72, 0.1]} />
      <Box size={[0.115, 1.2, 0.012]} color="#38211a" position={[0, 0.69, 0.13]} />
      {Array.from({ length: 12 }, (_, i) => (
        <Box key={i} size={[0.115, 0.007, 0.006]} color="#d9dde2" position={[0, 1.27 - 1.5 * (1 - 2 ** (-(i + 1) / 12)), 0.139]} metal={0.8} castShadow={false} />
      ))}
      <Box size={[0.17, 0.3, 0.045]} color="#caa06a" position={[-0.015, 1.43, 0.09]} rotation-z={0.1} />
      {Array.from({ length: 6 }, (_, i) => (
        <Cyl key={i} r={0.016} h={0.07} color="#d9dde2" position={[-0.12, 1.32 + i * 0.043, 0.1]} rotation-z={Math.PI / 2} metal={0.9} rough={0.2} seg={10} />
      ))}
      <Soft size={[0.2, 0.07, 0.03]} color="#f4f3ea" position={[0, 0.06, 0.11]} r={0.012} />
      <Soft size={[0.2, 0.07, 0.03]} color="#1b1c1f" position={[0, -0.13, 0.11]} r={0.012} />
      <Box size={[0.2, 0.045, 0.04]} color="#d9dde2" position={[0, -0.28, 0.115]} metal={0.9} rough={0.2} />
      {[-0.2, -0.33].map((y) => (
        <Cyl key={y} r={0.032} h={0.04} color="#1b1c1f" position={[0.24, y, 0.115]} rotation-x={Math.PI / 2} seg={18} />
      ))}
      {Array.from({ length: 6 }, (_, i) => (
        <Box key={i} size={[0.003, 1.6, 0.003]} color="#eef0f2" metal={0.9} rough={0.3} position={[-0.04 + i * 0.016, 0.52, 0.148]} castShadow={false} />
      ))}
    </group>
  );
}

function Baglama(p: ThreeElements["group"]) {
  const { face, bowl } = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(0, -0.46);
    s.bezierCurveTo(0.28, -0.46, 0.33, -0.2, 0.28, -0.02);
    s.bezierCurveTo(0.22, 0.2, 0.09, 0.32, 0.045, 0.48);
    s.lineTo(-0.045, 0.48);
    s.bezierCurveTo(-0.09, 0.32, -0.22, 0.2, -0.28, -0.02);
    s.bezierCurveTo(-0.33, -0.2, -0.28, -0.46, 0, -0.46);
    const profile = [[0.001, -0.46], [0.16, -0.43], [0.27, -0.3], [0.3, -0.16], [0.28, -0.02], [0.2, 0.18], [0.1, 0.33], [0.045, 0.48]].map(([x, y]) => new THREE.Vector2(x, y));
    return {
      face: new THREE.ExtrudeGeometry(s, { depth: 0.015, bevelEnabled: false, curveSegments: 24 }),
      bowl: new THREE.LatheGeometry(new THREE.SplineCurve(profile).getPoints(30), 24, Math.PI / 2, Math.PI),
    };
  }, []);
  return (
    <group {...p}>
      <mesh geometry={bowl} scale={[1, 1, 0.8]} castShadow>
        <meshPhysicalMaterial color="#7b3f1f" roughness={0.45} clearcoat={0.8} clearcoatRoughness={0.15} side={THREE.DoubleSide} />
      </mesh>
      <mesh geometry={face} castShadow>
        <meshStandardMaterial color="#e2b878" roughness={0.5} />
      </mesh>
      <Cyl r={0.03} h={0.01} color="#2a1710" position={[0, -0.3, 0.018]} rotation-x={Math.PI / 2} />
      <Box size={[0.07, 1.2, 0.05]} color="#6a3519" position={[0, 1.05, 0]} />
      {Array.from({ length: 14 }, (_, i) => (
        <Box key={i} size={[0.078, 0.008, 0.058]} color="#efe6cc" position={[0, 0.6 + i * 0.072, 0]} castShadow={false} />
      ))}
      {Array.from({ length: 7 }, (_, i) => (
        <Cyl key={i} r={0.012} r2={0.02} h={0.14} color="#2a1710" position={i < 4 ? [0.06, 1.48 + i * 0.045, 0] : [0, 1.49 + (i - 4) * 0.055, 0.06]} rotation={i < 4 ? [0, 0, -Math.PI / 2] : [Math.PI / 2, 0, 0]} seg={8} />
      ))}
      <Box size={[0.13, 0.02, 0.03]} color="#2a1710" position={[0, -0.16, 0.03]} />
      {[-0.02, 0, 0.02].map((x) => (
        <Box key={x} size={[0.003, 1.7, 0.003]} color="#f5f0df" metal={0.8} rough={0.3} position={[x, 0.64, 0.045]} castShadow={false} />
      ))}
    </group>
  );
}

export function MusicCorner() {
  return (
    <group>
      <ElectricGuitar position={[-4.88, 2.1, 0.75]} rotation-y={Math.PI / 2} scale={1.1} />
      <Baglama position={[-4.7, 2.1, 1.95]} rotation-y={Math.PI / 2} scale={1.1} />
      <group position={[-4.45, 0, 0.9]} rotation-y={Math.PI / 2}>
        <Soft size={[1.1, 0.95, 0.55]} color="#1d1f23" position={[0, 0.5, 0]} rough={0.9} />
        <Box size={[0.96, 0.6, 0.02]} color="#6d675a" position={[0, 0.4, 0.275]} rough={1} />
        <Box size={[0.96, 0.15, 0.02]} color="#e0c084" position={[0, 0.82, 0.275]} metal={0.5} rough={0.4} />
        {[0, 1, 2, 3, 4].map((i) => (
          <Cyl key={i} r={0.035} h={0.04} color={DARK} position={[-0.34 + i * 0.14, 0.82, 0.3]} rotation-x={Math.PI / 2} seg={16} />
        ))}
        <mesh position={[0.4, 0.82, 0.29]}>
          <sphereGeometry args={[0.022, 10, 10]} />
          <meshBasicMaterial color={[4, 0.9, 0.5]} />
        </mesh>
      </group>
    </group>
  );
}

const MINIS: [number, number, string][] = [[0.55, 0.2, "#eceadf"], [-0.42, 0.45, "#b3343c"], [-0.5, -0.35, "#17181a"]];

export function DiceTable() {
  const map = useMemo(mapTexture, []);
  const die = useRef<THREE.Group>(null!);
  const edges = useMemo(() => new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(0.27)), []);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    die.current.rotation.set(t * 0.25, t * 0.4, 0);
    die.current.position.y = 1.42 + Math.sin(t * 1.2) * 0.05;
  });
  return (
    <group position={[-3, 0, 2.55]}>
      <Cyl r={0.98} h={0.09} color={WOOD} wood position-y={0.86} rough={0.5} seg={48} />
      <Cyl r={0.09} h={0.82} color="#4f3a2b" wood position-y={0.42} />
      <Cyl r={0.45} r2={0.5} h={0.06} color="#4f3a2b" wood position-y={0.04} />
      <mesh rotation={[-Math.PI / 2, 0, 0.3]} position-y={0.911} receiveShadow>
        <planeGeometry args={[1.15, 1.15]} />
        <meshStandardMaterial map={map} roughness={1} />
      </mesh>
      <group ref={die} position={[0, 1.42, 0]}>
        <mesh castShadow>
          <icosahedronGeometry args={[0.27]} />
          <meshStandardMaterial color="#8d6fe0" roughness={0.18} metalness={0.2} flatShading emissive="#5b3fc0" emissiveIntensity={0.35} />
        </mesh>
        <lineSegments geometry={edges} scale={1.004}>
          <lineBasicMaterial color="#f7dc9b" />
        </lineSegments>
      </group>
      <pointLight position={[0, 1.3, 0.1]} color="#a68cf5" intensity={1.3} distance={2.4} />
      {MINIS.map(([x, z, c], i) => (
        <group key={i} position={[x, 0.91, z]}>
          <Cyl r={0.08} h={0.025} color={DARK} position-y={0.012} seg={20} />
          <Cyl r={0.03} r2={0.065} h={0.2} color={c} position-y={0.12} seg={12} />
          <mesh position-y={0.25} castShadow>
            <sphereGeometry args={[0.045, 12, 12]} />
            <meshStandardMaterial color={c} />
          </mesh>
        </group>
      ))}
      <Box size={[0.1, 0.1, 0.1]} color="#f2b84b" rough={0.3} position={[0.35, 0.96, -0.45]} rotation={[0, 0.5, 0]} />
    </group>
  );
}

// Sahadaki dizilim: kaleci, iki defans, iki orta saha, iki forvet.
const SLOTS: [number, number][] = [
  [-1.72, 0], [-1.18, -0.5], [-1.18, 0.5], [-0.68, -0.78], [-0.68, 0.78], [-0.28, -0.3], [-0.28, 0.3],
];

function PlayerPiece({ index, player, split }: { index: number; player: Player; split: Split }) {
  const g = useRef<THREE.Group>(null!);
  const inA = split.a.includes(index);
  const [sx, sz] = SLOTS[(inA ? split.a : split.b).indexOf(index)];
  const tx = inA ? sx : -sx;
  // Konum yalnızca ilk çizimde verilir; sonrası useFrame'in işi.
  const start = useRef<[number, number, number]>([tx, 0, sz]);
  useFrame((_, dt) => {
    const p = g.current.position;
    const k = 1 - Math.exp(-Math.min(dt, 0.1) * 4.5);
    const left = Math.hypot(tx - p.x, sz - p.z);
    p.x += (tx - p.x) * k;
    p.z += (sz - p.z) * k;
    p.y = Math.min(left, 0.7) * 0.5;
  });
  const h = 0.13 + player.rating * 0.014;
  return (
    <group ref={g} position={start.current}>
      <Cyl r={0.095} h={0.02} color={inA ? "#d8d8cf" : "#33363c"} position-y={0.01} seg={24} />
      <mesh position-y={h / 2 + 0.09} castShadow>
        <capsuleGeometry args={[0.062, h, 6, 16]} />
        <meshStandardMaterial color={inA ? "#f6f6f0" : "#17181b"} roughness={0.35} />
      </mesh>
      <mesh position-y={h + 0.22} castShadow>
        <sphereGeometry args={[0.062, 16, 16]} />
        <meshStandardMaterial color="#e2a983" roughness={0.6} />
      </mesh>
    </group>
  );
}

export function PitchTable({ players, split }: { players: Player[]; split: Split }) {
  const t = useMemo(pitchTexture, []);
  return (
    <group position={[1.7, 0, 1.4]}>
      <Soft size={[4.5, 0.14, 3]} color={WOOD} wood position={[0, 0.7, 0]} rough={0.5} />
      {[[-2, -1.25], [2, -1.25], [-2, 1.25], [2, 1.25]].map(([x, z], i) => (
        <Cyl key={i} r={0.07} r2={0.045} h={0.65} color="#664a33" wood position={[x, 0.32, z]} />
      ))}
      <mesh rotation-x={-Math.PI / 2} position-y={0.776} receiveShadow>
        <planeGeometry args={[4.1, 2.6]} />
        <meshStandardMaterial map={t} roughness={0.95} />
      </mesh>
      <group position-y={0.778}>
        {players.map((p, i) => (
          <PlayerPiece key={p.name} index={i} player={p} split={split} />
        ))}
        <mesh position={[0, 0.045, 0]} castShadow>
          <icosahedronGeometry args={[0.045, 2]} />
          <meshStandardMaterial color="#ffffff" />
        </mesh>
        {[-1.93, 1.93].map((x) => (
          <group key={x} position-x={x}>
            {[-0.36, 0.36].map((z) => (
              <Cyl key={z} r={0.014} h={0.3} color="#ffffff" position={[0, 0.15, z]} seg={10} />
            ))}
            <Cyl r={0.014} h={0.74} color="#ffffff" position={[0, 0.3, 0]} rotation-x={Math.PI / 2} seg={10} />
          </group>
        ))}
        {[[-2.12, -1.36], [2.12, -1.36], [-2.12, 1.36], [2.12, 1.36]].map(([x, z], i) => (
          <group key={i} position={[x, 0, z]}>
            <Cyl r={0.018} h={0.9} color="#c8ccd2" position-y={0.45} metal={0.6} seg={10} />
            <mesh position-y={0.92} rotation-y={Math.atan2(-x, -z)}>
              <boxGeometry args={[0.24, 0.12, 0.05]} />
              <meshBasicMaterial color={[2.6, 2.8, 2.3]} />
            </mesh>
          </group>
        ))}
      </group>
      <pointLight position={[0, 2.5, 0]} color="#f3ffe0" intensity={5} distance={4.5} decay={1.6} />
    </group>
  );
}
