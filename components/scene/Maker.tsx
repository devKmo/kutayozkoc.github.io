"use client";

import { useFrame, type ThreeElements } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { Box, Cyl, DARK, Soft } from "./primitives";

function Printer(p: ThreeElements["group"]) {
  const head = useRef<THREE.Group>(null!);
  const part = useRef<THREE.Group>(null!);
  const clip = useMemo(() => new THREE.Plane(new THREE.Vector3(0, -1, 0), 0), []);
  const mat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#f2b84b", roughness: 0.45, flatShading: true, clippingPlanes: [clip], side: THREE.DoubleSide }),
    [clip],
  );
  const world = useMemo(() => new THREE.Vector3(), []);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    // Parça, kırpma düzlemi yükseldikçe katman katman ortaya çıkar.
    const k = 0.22 + ((t * 0.018) % 0.78);
    part.current.getWorldPosition(world);
    clip.constant = world.y + k * 0.58;
    head.current.position.set(Math.sin(t * 2.3) * 0.17, 0.25 + k * 0.58, Math.sin(t * 3.1) * 0.14);
  });
  return (
    <group {...p}>
      <Soft size={[1.3, 0.2, 1.2]} color="#22252a" position={[0, 0.1, 0]} />
      {[[-0.6, -0.55], [0.6, -0.55], [-0.6, 0.55], [0.6, 0.55]].map(([x, z], i) => (
        <Box key={i} size={[0.08, 1.2, 0.08]} color="#2d3138" position={[x, 0.75, z]} metal={0.3} />
      ))}
      <Soft size={[1.3, 0.14, 1.2]} color="#22252a" position={[0, 1.38, 0]} />
      <Box size={[0.95, 0.03, 0.85]} color="#5b4a2f" position={[0, 0.225, 0]} metal={0.5} rough={0.35} />
      <mesh position={[0, 0.8, -0.56]}>
        <planeGeometry args={[1.12, 1.05]} />
        <meshStandardMaterial color="#3b4048" />
      </mesh>
      <mesh position={[0, 1.295, 0.2]} rotation-x={Math.PI / 2}>
        <planeGeometry args={[0.9, 0.05]} />
        <meshBasicMaterial color={[3.2, 3, 2.5]} />
      </mesh>
      <pointLight position={[0, 1.15, 0.25]} color="#fff3d0" intensity={1.6} distance={2.2} />
      <group ref={head} position={[0, 0.5, 0]}>
        <Soft size={[0.2, 0.22, 0.2]} color="#eceadf" position={[0, 0.18, 0]} r={0.03} />
        <Cyl r={0.035} r2={0.008} h={0.07} color="#d6a45c" position-y={0.035} metal={0.8} rough={0.3} />
      </group>
      {/* Basılan parça: küçük bir roket */}
      <group ref={part} position={[0, 0.24, 0]}>
        <mesh material={mat} position-y={0.2}>
          <cylinderGeometry args={[0.12, 0.15, 0.4, 10]} />
        </mesh>
        <mesh material={mat} position-y={0.48}>
          <coneGeometry args={[0.12, 0.2, 10]} />
        </mesh>
        {[0, 1, 2].map((i) => (
          <group key={i} rotation-y={(i / 3) * Math.PI * 2}>
            <mesh material={mat} position={[0.18, 0.1, 0]} rotation-z={0.3}>
              <boxGeometry args={[0.12, 0.24, 0.03]} />
            </mesh>
          </group>
        ))}
      </group>
      {[[0.3, "#f2b84b"], [-0.2, "#c9b6f2"]].map(([x, c]) => (
        <mesh key={c} position={[x as number, 1.72, -0.2]} rotation-y={0.5} castShadow>
          <torusGeometry args={[0.2, 0.075, 14, 32]} />
          <meshStandardMaterial color={c as string} roughness={0.5} />
        </mesh>
      ))}
    </group>
  );
}

function Aquarium(p: ThreeElements["group"]) {
  const fish = useRef<THREE.Group>(null!);
  useFrame(({ clock }) => {
    fish.current.children.forEach((f, i) => {
      const a = clock.elapsedTime * (0.35 + i * 0.07) + i * 2.1;
      f.position.set(Math.cos(a) * 0.42, 0.28 + i * 0.1 + Math.sin(a * 2) * 0.03, Math.sin(a) * 0.2);
      f.rotation.y = -Math.atan2(Math.cos(a) * 0.2, -Math.sin(a) * 0.42);
    });
  });
  return (
    <group {...p}>
      <Soft size={[1.3, 0.08, 0.8]} color={DARK} position={[0, 0.03, 0]} r={0.02} />
      <Box size={[1.2, 0.07, 0.7]} color="#d8bd85" position-y={0.1} />
      <Soft size={[1.3, 0.1, 0.8]} color={DARK} position={[0, 0.79, 0]} r={0.02} />
      {[-0.45, -0.32, 0.3, 0.46].map((x, i) => (
        <mesh key={x} position={[x, 0.28, -0.12 + (i % 2) * 0.16]} scale={[0.035, 0.2 + i * 0.02, 0.02]}>
          <sphereGeometry args={[1, 10, 10]} />
          <meshStandardMaterial color="#6cc06a" />
        </mesh>
      ))}
      <mesh position={[0.05, 0.17, 0.05]}>
        <dodecahedronGeometry args={[0.11]} />
        <meshStandardMaterial color="#7a7770" flatShading />
      </mesh>
      <group ref={fish}>
        {["#ff8f4d", "#f7d35c", "#ff8f4d", "#f1f1ff"].map((c, i) => (
          <group key={i}>
            <mesh scale={[0.085, 0.048, 0.028]}>
              <sphereGeometry args={[1, 14, 10]} />
              <meshStandardMaterial color={c} emissive={c} emissiveIntensity={0.4} />
            </mesh>
            <mesh position-x={-0.095} rotation-z={-Math.PI / 2} scale={[1, 1, 0.3]}>
              <coneGeometry args={[0.04, 0.06, 8]} />
              <meshStandardMaterial color={c} />
            </mesh>
          </group>
        ))}
      </group>
      <mesh position-y={0.43} renderOrder={2}>
        <boxGeometry args={[1.24, 0.64, 0.74]} />
        <meshStandardMaterial color="#58c7c9" transparent opacity={0.3} roughness={0.1} emissive="#2fa3ad" emissiveIntensity={0.4} depthWrite={false} />
      </mesh>
      <pointLight position={[0, 0.5, 0.6]} color="#62d5c5" intensity={0.9} distance={2.2} />
    </group>
  );
}

export function MakerCorner() {
  return (
    <group position={[3.2, 0, -3.2]}>
      <Soft size={[3, 1, 1.35]} color="#7d5d40" wood position={[0, 0.55, 0]} r={0.04} />
      {[-0.75, 0.75].map((x) => (
        <group key={x}>
          <Box size={[1.36, 0.8, 0.03]} color="#94714f" wood position={[x, 0.56, 0.685]} />
          <mesh position={[x * 0.2, 0.6, 0.72]}>
            <sphereGeometry args={[0.04, 14, 14]} />
            <meshStandardMaterial color="#e0c084" metalness={0.7} roughness={0.3} />
          </mesh>
        </group>
      ))}
      <Printer position={[-0.7, 1.05, 0]} />
      <Aquarium position={[0.78, 1.05, 0.05]} />
      {/* Siyah beyaz atkı */}
      <group position={[0.05, 3.7, -0.72]}>
        {Array.from({ length: 11 }, (_, i) => (
          <Box key={i} size={[0.2, 0.42, 0.05]} color={i % 2 ? "#f1f1ec" : "#17181a"} position={[-1 + i * 0.2, -Math.sin((i / 10) * Math.PI) * 0.13, 0]} rough={1} />
        ))}
      </group>
    </group>
  );
}

export function RobotCar() {
  const g = useRef<THREE.Group>(null!);
  const wheels = useRef<THREE.Group>(null!);
  useFrame(({ clock }, dt) => {
    const a = clock.elapsedTime * 0.4;
    g.current.position.set(2.5 + Math.cos(a) * 0.65, 0, -1.3 + Math.sin(a) * 0.45);
    g.current.rotation.y = Math.atan2(-Math.cos(a) * 0.45, -Math.sin(a) * 0.65);
    wheels.current.children.forEach((w) => (w.rotation.z -= dt * 3));
  });
  return (
    <group ref={g}>
      <Soft size={[0.56, 0.07, 0.34]} color="#f2b84b" position={[0, 0.17, 0]} r={0.02} />
      <Box size={[0.26, 0.045, 0.2]} color="#1f7a86" position={[-0.05, 0.25, 0]} />
      <Box size={[0.09, 0.05, 0.09]} color={DARK} position={[-0.06, 0.29, 0]} />
      <Box size={[0.04, 0.12, 0.22]} color="#d7dbe0" position={[0.24, 0.27, 0]} />
      {[-0.055, 0.055].map((z) => (
        <Cyl key={z} r={0.036} h={0.05} color="#3d4148" position={[0.27, 0.27, z]} rotation-z={Math.PI / 2} />
      ))}
      <group ref={wheels}>
        {[[-0.18, -0.21], [0.18, -0.21], [-0.18, 0.21], [0.18, 0.21]].map(([x, z], i) => (
          <group key={i} position={[x, 0.1, z]}>
            <Cyl r={0.1} h={0.07} color={DARK} rotation-x={Math.PI / 2} seg={20} />
            <Box size={[0.13, 0.035, 0.075]} color="#f4f3ea" />
          </group>
        ))}
      </group>
    </group>
  );
}
