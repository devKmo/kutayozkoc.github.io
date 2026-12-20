"use client";

import { useFrame, type ThreeElements } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { Box, Cyl, DARK, Plant, Soft, WOOD } from "./primitives";
import { codeTexture, createGame, diplomaTexture, floorTexture, notebookTexture, rugTexture, seeded, windowTexture } from "./textures";

/** Duvarın alt yarısını saran dikey lambri. */
function Paneling() {
  const tone = "#426f5c";
  return (
    <group>
      <Box size={[10, 1.5, 0.04]} color={tone} rough={0.7} position={[0, 0.75, -3.975]} />
      <Box size={[0.04, 1.5, 8]} color={tone} rough={0.7} position={[-4.975, 0.75, 0]} />
      {Array.from({ length: 33 }, (_, i) => (
        <Box key={i} size={[0.17, 1.42, 0.05]} color={tone} rough={0.6} position={[-4.8 + i * 0.3, 0.75, -3.945]} />
      ))}
      {Array.from({ length: 26 }, (_, i) => (
        <Box key={i} size={[0.05, 1.42, 0.17]} color={tone} rough={0.6} position={[-4.945, 0.75, -3.75 + i * 0.3]} />
      ))}
      <Box size={[10, 0.07, 0.13]} color="#4f7f6b" rough={0.5} position={[0, 1.52, -3.92]} />
      <Box size={[0.13, 0.07, 8]} color="#4f7f6b" rough={0.5} position={[-4.92, 1.52, 0]} />
    </group>
  );
}

export function Room() {
  const floor = useMemo(floorTexture, []);
  const rug = useMemo(rugTexture, []);
  const view = useMemo(windowTexture, []);
  return (
    <group>
      <Soft size={[10.5, 0.5, 8.5]} color="#4f3a2b" wood r={0.12} position={[-0.05, -0.27, -0.05]} />
      <mesh rotation-x={-Math.PI / 2} position={[0, 0.001, 0]} receiveShadow>
        <planeGeometry args={[10, 8]} />
        <meshStandardMaterial map={floor} roughness={0.62} />
      </mesh>
      <Box size={[10.3, 4.7, 0.25]} color="#4f8069" rough={0.95} position={[-0.1, 2.33, -4.12]} />
      <Box size={[0.25, 4.7, 8.2]} color="#467561" rough={0.95} position={[-5.12, 2.33, -0.05]} />
      <Paneling />
      <group position={[-4.97, 2.75, -1.75]} rotation-y={Math.PI / 2}>
        <Box size={[2.1, 1.9, 0.1]} color="#ece7d6" />
        <mesh position-z={0.055}>
          <planeGeometry args={[1.9, 1.7]} />
          <meshBasicMaterial map={view} />
        </mesh>
        <Box size={[0.06, 1.7, 0.05]} color="#ece7d6" position-z={0.08} />
        <Box size={[2.3, 0.08, 0.3]} color="#ece7d6" position={[0, -0.98, 0.1]} />
        <Plant position={[0.72, -0.94, 0.14]} scale={0.5} />
      </group>
      <mesh rotation-x={-Math.PI / 2} position={[-1.7, 0.02, 0.35]} receiveShadow>
        <planeGeometry args={[3.5, 2.5]} />
        <meshStandardMaterial map={rug} roughness={1} />
      </mesh>
    </group>
  );
}

function Lamp(p: ThreeElements["group"]) {
  return (
    <group {...p}>
      <Cyl r={0.2} h={0.05} color={DARK} position-y={0.025} metal={0.4} />
      <Cyl r={0.022} h={0.75} color={DARK} position={[0, 0.4, 0]} metal={0.4} />
      <Cyl r={0.022} h={0.55} color={DARK} position={[0.22, 0.92, 0.06]} rotation={[0.2, 0, -0.95]} metal={0.4} />
      <group position={[0.46, 0.98, 0.13]} rotation={[0.15, 0, -0.1]}>
        <mesh castShadow>
          <coneGeometry args={[0.24, 0.3, 32, 1, true]} />
          <meshStandardMaterial color="#f2b84b" roughness={0.4} side={THREE.DoubleSide} emissive="#f2a23a" emissiveIntensity={0.35} />
        </mesh>
        <mesh position-y={-0.1}>
          <sphereGeometry args={[0.085, 16, 16]} />
          <meshBasicMaterial color={[5, 3.7, 1.9]} />
        </mesh>
      </group>
      <pointLight position={[0.46, 0.72, 0.2]} color="#ffbe62" intensity={5.5} distance={5} decay={1.7} />
    </group>
  );
}

function Keyboard() {
  return (
    <group position={[-0.1, 1.51, 0.34]}>
      <Soft size={[1.15, 0.05, 0.4]} color="#2b2e35" position={[0, 0.025, 0]} r={0.02} />
      {Array.from({ length: 52 }, (_, i) => {
        const x = i % 13;
        const y = Math.floor(i / 13);
        return (
          <mesh key={i} position={[-0.5 + x * 0.0835, 0.06, -0.135 + y * 0.09]}>
            <boxGeometry args={[0.068, 0.03, 0.072]} />
            <meshStandardMaterial color={i === 0 ? "#f2b84b" : i === 38 || i === 25 ? "#c9b6f2" : "#eceadf"} roughness={0.7} />
          </mesh>
        );
      })}
    </group>
  );
}

function Notebook(p: ThreeElements["group"]) {
  const t = useMemo(notebookTexture, []);
  return (
    <group {...p}>
      <Soft size={[1.06, 0.035, 0.75]} color="#6d2b33" r={0.015} position={[0, 0.018, 0]} />
      <Box size={[1, 0.022, 0.69]} color="#e6e2d2" position-y={0.047} />
      <mesh rotation-x={-Math.PI / 2} position-y={0.0595} receiveShadow>
        <planeGeometry args={[1, 0.69]} />
        <meshStandardMaterial map={t} color="#b9b5a8" roughness={0.95} />
      </mesh>
      <group position={[0.2, 0.08, 0.28]} rotation={[0, 0.25, Math.PI / 2]}>
        <Cyl r={0.018} h={0.44} color="#f2b84b" seg={12} />
        <Cyl r={0.018} r2={0.002} h={0.06} color={DARK} position-y={-0.25} seg={12} />
      </group>
    </group>
  );
}

export function Desk() {
  const game = useMemo(createGame, []);
  const code = useMemo(codeTexture, []);
  const acc = useRef(0);
  useFrame(({ clock }, dt) => {
    acc.current += dt;
    if (acc.current < 1 / 24) return;
    game.draw(clock.elapsedTime, Math.min(acc.current, 0.1));
    acc.current = 0;
  });
  return (
    <group position={[-1.6, 0, -3.15]}>
      <Soft size={[4.9, 0.12, 1.5]} color={WOOD} wood position={[0, 1.44, 0]} r={0.04} rough={0.5} />
      {[[-2.3, -0.6], [2.3, -0.6], [-2.3, 0.6], [2.3, 0.6]].map(([x, z], i) => (
        <Box key={i} size={[0.1, 1.4, 0.1]} color={DARK} position={[x, 0.7, z]} metal={0.3} />
      ))}
      <Soft size={[0.95, 1, 1.2]} color="#725339" wood position={[1.65, 0.86, 0]} r={0.03} />
      {[0.62, 0.93, 1.22].map((y) => (
        <Box key={y} size={[0.3, 0.04, 0.05]} color="#e0c084" position={[1.65, y, 0.62]} metal={0.6} rough={0.3} />
      ))}
      {/* Monitör */}
      <group position={[-0.15, 1.5, -0.3]}>
        <Cyl r={0.3} h={0.04} color={DARK} position-y={0.02} metal={0.4} />
        <Box size={[0.08, 0.4, 0.06]} color={DARK} position={[0, 0.2, -0.05]} />
        <Soft size={[2.16, 1.26, 0.09]} color="#17191d" position={[0, 0.92, 0]} r={0.035} rough={0.4} />
        <mesh position={[0, 0.92, 0.048]}>
          <planeGeometry args={[2.06, 1.16]} />
          <meshBasicMaterial map={game.texture} color={[1.35, 1.35, 1.35]} />
        </mesh>
        <pointLight position={[0, 0.8, 0.7]} color="#a68cf5" intensity={3.2} distance={4} decay={1.8} />
      </group>
      {/* Dizüstü */}
      <group position={[1.6, 1.5, 0.05]} rotation-y={-0.2}>
        <Soft size={[1, 0.04, 0.68]} color="#b9bec6" position={[0, 0.02, 0]} r={0.015} metal={0.7} rough={0.35} />
        <Box size={[0.86, 0.006, 0.34]} color="#2c2f35" position={[0, 0.043, -0.1]} castShadow={false} />
        <group position={[0, 0.04, -0.33]} rotation-x={-0.28}>
          <Soft size={[1, 0.66, 0.03]} color="#b9bec6" position={[0, 0.33, 0]} r={0.014} metal={0.7} rough={0.35} />
          <mesh position={[0, 0.33, 0.017]}>
            <planeGeometry args={[0.93, 0.59]} />
            <meshBasicMaterial map={code} color={[1.2, 1.2, 1.2]} />
          </mesh>
        </group>
      </group>
      <Keyboard />
      <Soft size={[0.14, 0.06, 0.22]} color="#eceadf" position={[0.66, 1.53, 0.36]} r={0.028} />
      {/* Kupa */}
      <group position={[0.84, 1.5, -0.4]}>
        <Cyl r={0.1} h={0.22} color="#f4f3ea" position-y={0.11} />
        <mesh position={[0.11, 0.12, 0]} castShadow>
          <torusGeometry args={[0.06, 0.016, 10, 20]} />
          <meshStandardMaterial color="#f4f3ea" />
        </mesh>
        <Cyl r={0.088} h={0.005} color="#3a2013" position-y={0.221} />
      </group>
      <Lamp position={[-2.2, 1.5, -0.45]} />
      <Notebook position={[-1.45, 1.505, 0.26]} rotation-y={0.2} />
    </group>
  );
}

export function Chair() {
  return (
    <group position={[-0.15, 0, -1.35]} rotation-y={-2.5}>
      {[0, 1, 2, 3, 4].map((i) => (
        <group key={i} rotation-y={(i / 5) * Math.PI * 2}>
          <Box size={[0.5, 0.05, 0.07]} color={DARK} position={[0.25, 0.12, 0]} />
          <mesh position={[0.48, 0.06, 0]} castShadow>
            <sphereGeometry args={[0.06, 12, 12]} />
            <meshStandardMaterial color={DARK} />
          </mesh>
        </group>
      ))}
      <Cyl r={0.045} h={0.65} color="#8b9098" position-y={0.42} metal={0.7} rough={0.3} />
      <Soft size={[0.9, 0.16, 0.85]} color="#eceadf" position={[0, 0.82, 0]} r={0.075} rough={0.9} />
      <Soft size={[0.82, 0.95, 0.14]} color="#eceadf" position={[0, 1.42, -0.42]} rotation={[-0.12, 0, 0]} r={0.065} rough={0.9} />
    </group>
  );
}

function GradCap(p: ThreeElements["group"]) {
  return (
    <group {...p}>
      <Cyl r={0.12} r2={0.135} h={0.14} color="#1b1d22" position-y={0.07} />
      <Box size={[0.4, 0.018, 0.4]} color="#1b1d22" position-y={0.15} rotation-y={0.6} />
      <Cyl r={0.018} h={0.02} color="#f2b84b" position-y={0.165} seg={12} />
      <Box size={[0.2, 0.008, 0.012]} color="#f2b84b" position={[0.09, 0.163, 0.045]} rotation-y={-0.45} />
      <Cyl r={0.008} r2={0.02} h={0.15} color="#f2b84b" position={[0.185, 0.095, 0.09]} seg={8} />
    </group>
  );
}

export function Diploma() {
  const t = useMemo(diplomaTexture, []);
  return (
    <group position={[1.42, 3.15, -3.95]}>
      <Soft size={[1.3, 0.96, 0.07]} color="#b08a3e" r={0.02} rough={0.35} metal={0.3} />
      <mesh position-z={0.037}>
        <planeGeometry args={[1.16, 0.82]} />
        <meshStandardMaterial map={t} roughness={0.6} />
      </mesh>
    </group>
  );
}

export function Shelf() {
  const books = useMemo(() => {
    const r = seeded(13);
    const cols = ["#c9b6f2", "#f2b84b", "#eceadf", "#6d2b33", "#274d78", "#d97f6a", "#23262b"];
    let x = -1.85;
    return Array.from({ length: 13 }, () => {
      const w = 0.07 + r() * 0.07;
      const b = { x: x + w / 2, w, h: 0.38 + r() * 0.2, c: cols[Math.floor(r() * cols.length)] };
      x += w + 0.008;
      return b;
    });
  }, []);
  return (
    <group position={[-1.6, 3.62, -3.75]}>
      <Soft size={[4.1, 0.08, 0.5]} color={WOOD} wood r={0.02} />
      {/* Raf altı ışığı */}
      <mesh position={[0, -0.045, 0.12]}>
        <boxGeometry args={[3.8, 0.012, 0.03]} />
        <meshBasicMaterial color={[3.2, 2.1, 1]} />
      </mesh>
      {[-1.2, 1.2].map((x) => (
        <pointLight key={x} position={[x, -0.18, 0.22]} color="#ffc476" intensity={1.5} distance={2.6} decay={1.8} />
      ))}
      {books.map((b, i) => (
        <Box key={i} size={[b.w, b.h, 0.34]} color={b.c} position={[b.x, 0.04 + b.h / 2, 0]} />
      ))}
      {/* Ödül */}
      <group position={[0.3, 0.04, 0]}>
        <Cyl r={0.14} h={0.1} color={DARK} position-y={0.05} />
        <Cyl r={0.025} h={0.16} color="#e6b34a" position-y={0.17} metal={0.3} rough={0.25} />
        <mesh position-y={0.36} castShadow>
          <octahedronGeometry args={[0.16]} />
          <meshStandardMaterial color="#e6b34a" metalness={0.35} roughness={0.25} />
        </mesh>
      </group>
      {/* 3D baskı figürler */}
      <mesh position={[0.85, 0.18, 0.02]} castShadow>
        <torusKnotGeometry args={[0.1, 0.035, 80, 12]} />
        <meshStandardMaterial color="#c9b6f2" roughness={0.5} />
      </mesh>
      <GradCap position={[1.27, 0.04, 0.02]} />
      <Plant position={[1.72, 0.04, 0]} scale={0.72} />
    </group>
  );
}
