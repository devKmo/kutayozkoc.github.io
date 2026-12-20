"use client";

import { RoundedBox } from "@react-three/drei";
import type { ThreeElements } from "@react-three/fiber";
import { useMemo } from "react";
import { grainTexture, seeded } from "./textures";

export type V3 = [number, number, number];
export const WOOD = "#8d6a49";
export const DARK = "#23262b";

type Surface = { color: string; rough?: number; metal?: number; wood?: boolean };
type MeshProps = Omit<ThreeElements["mesh"], "args">;

function Skin({ color, rough, metal, wood }: Surface) {
  return <meshStandardMaterial color={color} roughness={rough} metalness={metal} map={wood ? grainTexture() : null} />;
}

export function Box({ size, color, rough = 0.75, metal = 0, wood, ...p }: MeshProps & Surface & { size: V3 }) {
  return (
    <mesh castShadow receiveShadow {...p}>
      <boxGeometry args={size} />
      <Skin color={color} rough={rough} metal={metal} wood={wood} />
    </mesh>
  );
}

export function Soft({ size, color, r = 0.05, rough = 0.6, metal = 0, wood, position, rotation }: Surface & { size: V3; r?: number; position?: V3; rotation?: V3 }) {
  return (
    <RoundedBox args={size} radius={r} smoothness={4} castShadow receiveShadow position={position} rotation={rotation}>
      <Skin color={color} rough={rough} metal={metal} wood={wood} />
    </RoundedBox>
  );
}

export function Cyl({ r, r2 = r, h, color, rough = 0.6, metal = 0, wood, seg = 32, ...p }: MeshProps & Surface & { r: number; r2?: number; h: number; seg?: number }) {
  return (
    <mesh castShadow receiveShadow {...p}>
      <cylinderGeometry args={[r, r2, h, seg]} />
      <Skin color={color} rough={rough} metal={metal} wood={wood} />
    </mesh>
  );
}

export function Plant(p: ThreeElements["group"]) {
  const leaves = useMemo(() => {
    const r = seeded(5);
    return Array.from({ length: 13 }, (_, i) => ({ ry: i * 2.4, tilt: 0.25 + r() * 0.75, s: 0.7 + r() * 0.5 }));
  }, []);
  return (
    <group {...p}>
      <Cyl r={0.24} r2={0.17} h={0.36} color="#c98a63" position-y={0.18} />
      {leaves.map((l, i) => (
        <group key={i} position-y={0.34} rotation={[0, l.ry, 0]}>
          <mesh rotation-z={l.tilt} position={[-Math.sin(l.tilt) * 0.32 * l.s, Math.cos(l.tilt) * 0.32 * l.s, 0]} scale={[0.075 * l.s, 0.36 * l.s, 0.022]} castShadow>
            <sphereGeometry args={[1, 12, 10]} />
            <meshStandardMaterial color={i % 3 ? "#5fa365" : "#86bd6d"} roughness={0.7} />
          </mesh>
        </group>
      ))}
    </group>
  );
}
