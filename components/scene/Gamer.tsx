"use client";

import { useFrame } from "@react-three/fiber";
import { useMemo, useRef, type ReactNode } from "react";
import * as THREE from "three";
import { Box, Cyl, DARK, Soft, type V3 } from "./primitives";
import { chairBadgeTexture, jerseyTexture } from "./textures";

const SKIN = "#dfa27c";
const HAIR = "#2b1c16";
const JEANS = "#34425c";
const RED = "#c42f40";
const UP = new THREE.Vector3(0, 1, 0);

/** İki nokta arasında yuvarlak uçlu uzuv. */
function Limb({ from, to, r, color, map }: { from: V3; to: V3; r: number; color?: string; map?: THREE.Texture }) {
  const { mid, turn, length } = useMemo(() => {
    const a = new THREE.Vector3(...from);
    const b = new THREE.Vector3(...to);
    const dir = b.clone().sub(a);
    return {
      mid: a.clone().add(b).multiplyScalar(0.5),
      turn: new THREE.Quaternion().setFromUnitVectors(UP, dir.clone().normalize()),
      length: dir.length(),
    };
    // Uzuvlar sabit: konumlar yalnızca ilk çizimde okunur.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    <mesh position={mid} quaternion={turn} castShadow receiveShadow>
      <capsuleGeometry args={[r, length, 8, 20]} />
      <meshStandardMaterial color={color} map={map ?? null} roughness={0.85} />
    </mesh>
  );
}

function Ball({ at, size, color, rough = 0.75, children }: { at: V3; size: V3; color: string; rough?: number; children?: ReactNode }) {
  return (
    <mesh position={at} scale={size} castShadow>
      <sphereGeometry args={[1, 28, 22]} />
      <meshStandardMaterial color={color} roughness={rough} />
      {children}
    </mesh>
  );
}

function GamingChair() {
  const badge = useMemo(chairBadgeTexture, []);
  return (
    <group>
      {[0, 1, 2, 3, 4].map((i) => (
        <group key={i} rotation-y={(i / 5) * Math.PI * 2 + 0.3}>
          <Box size={[0.5, 0.05, 0.08]} color={DARK} position={[0.25, 0.13, 0]} metal={0.3} />
          <mesh position={[0.48, 0.06, 0]} castShadow>
            <sphereGeometry args={[0.06, 12, 12]} />
            <meshStandardMaterial color={RED} />
          </mesh>
        </group>
      ))}
      <Cyl r={0.05} h={0.6} color="#8b9098" position-y={0.42} metal={0.7} rough={0.3} />
      <Soft size={[0.74, 0.16, 0.9]} color="#1d1f25" position={[0, 0.82, -0.04]} r={0.07} />
      {[-1, 1].map((s) => (
        <group key={s}>
          <Soft size={[0.14, 0.2, 0.86]} color={RED} position={[s * 0.4, 0.85, -0.04]} r={0.06} />
          <Box size={[0.05, 0.36, 0.08]} color={DARK} position={[s * 0.52, 1.05, 0.12]} metal={0.4} />
          <Soft size={[0.13, 0.06, 0.46]} color="#1d1f25" position={[s * 0.53, 1.25, 0.04]} r={0.028} />
        </group>
      ))}
      <group position={[0, 0.86, 0.37]} rotation-x={0.12}>
        <Soft size={[0.66, 1.16, 0.15]} color="#1d1f25" position={[0, 0.6, 0]} r={0.07} />
        {[-1, 1].map((s) => (
          <Soft key={s} size={[0.13, 0.92, 0.22]} color={RED} position={[s * 0.36, 0.56, -0.03]} rotation={[0, 0, s * -0.05]} r={0.06} />
        ))}
        <mesh position={[0, 0.72, 0.077]}>
          <planeGeometry args={[0.5, 0.25]} />
          <meshStandardMaterial map={badge} transparent roughness={0.6} />
        </mesh>
      </group>
    </group>
  );
}

/** Başın çevresine dağılmış saç tutamları: [yatay açı, tepeden açı]. */
const TUFTS = [
  ...Array.from({ length: 5 }, (_, i) => [i * 1.26, 0.28]),
  ...Array.from({ length: 10 }, (_, i) => [i * 0.63 + 0.2, 0.78]),
  ...Array.from({ length: 9 }, (_, i) => [-1.75 + i * 0.44, 1.3]),
  ...Array.from({ length: 7 }, (_, i) => [-1.2 + i * 0.4, 1.75]),
];

function Head() {
  return (
    <group>
      <Ball at={[0, 0, 0]} size={[0.285, 0.32, 0.29]} color={SKIN} />
      {/* Saç: tepe, ense ve öne taranmış perçem */}
      <mesh position={[0, 0.035, 0.025]} rotation-x={0.5} scale={[0.315, 0.335, 0.315]} castShadow>
        <sphereGeometry args={[1, 32, 20, 0, Math.PI * 2, 0, Math.PI * 0.56]} />
        <meshStandardMaterial color={HAIR} roughness={0.9} side={THREE.DoubleSide} />
      </mesh>
      {TUFTS.map(([a, b], i) => (
        <group key={i} rotation={[0, a, 0]}>
          <mesh position={[0, 0.035 + Math.cos(b) * 0.315, 0.02 + Math.sin(b) * 0.3]} rotation-x={b + 0.22} scale={[0.1, 0.045, 0.125]} castShadow>
            <sphereGeometry args={[1, 14, 10]} />
            <meshStandardMaterial color={i % 3 ? HAIR : "#3a271e"} roughness={0.9} />
          </mesh>
        </group>
      ))}
      {[[-0.15, 0.22, -0.18], [-0.03, 0.265, -0.2], [0.1, 0.25, -0.19], [0.18, 0.2, -0.15]].map((at, i) => (
        <Ball key={i} at={at as V3} size={[0.1, 0.075, 0.1]} color={HAIR} rough={0.9} />
      ))}
      {/* Yüz */}
      {[-1, 1].map((s) => (
        <group key={s}>
          <Ball at={[s * 0.1, 0.01, -0.262]} size={[0.03, 0.042, 0.02]} color="#1a1412" rough={0.2} />
          <Box size={[0.085, 0.02, 0.02]} color={HAIR} position={[s * 0.1, 0.09, -0.272]} rotation-z={s * -0.08} />
        </group>
      ))}
      <Ball at={[0, -0.05, -0.29]} size={[0.034, 0.042, 0.035]} color="#d4946d" />
      <mesh position={[0, -0.115, -0.262]} rotation={[0.35, 0, Math.PI]}>
        <torusGeometry args={[0.065, 0.011, 8, 18, Math.PI]} />
        <meshStandardMaterial color="#7d3329" />
      </mesh>
      {/* Kulaklık */}
      <mesh position-y={0.02} castShadow>
        <torusGeometry args={[0.36, 0.032, 12, 36, Math.PI]} />
        <meshStandardMaterial color="#eceadf" roughness={0.45} />
      </mesh>
      {[-1, 1].map((s) => (
        <group key={s} position={[s * 0.315, -0.01, 0]} rotation-z={Math.PI / 2}>
          <Cyl r={0.125} h={0.1} color="#1d1f25" />
          <mesh position-y={-s * 0.053} rotation-x={Math.PI / 2}>
            <torusGeometry args={[0.082, 0.013, 10, 28]} />
            <meshBasicMaterial color={[3, 0.5, 0.65]} />
          </mesh>
        </group>
      ))}
      <Limb from={[-0.32, -0.08, -0.05]} to={[-0.13, -0.19, -0.3]} r={0.012} color="#1d1f25" />
      <Ball at={[-0.11, -0.195, -0.315]} size={[0.03, 0.025, 0.025]} color="#1d1f25" />
    </group>
  );
}

/** Kutay, masasının başında oyun oynarken. Ekrana, yani -z yönüne bakar. */
export function Gamer() {
  const jersey = useMemo(jerseyTexture, []);
  const body = useRef<THREE.Group>(null);
  const head = useRef<THREE.Group>(null);
  const left = useRef<THREE.Group>(null);
  const right = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (!body.current || !head.current || !left.current || !right.current) return;
    const t = clock.elapsedTime;
    // On dört saniyede bir oyundan kafasını kaldırıp omzunun üstünden bakar.
    const c = t % 14;
    const look = THREE.MathUtils.smoothstep(c, 9, 9.6) - THREE.MathUtils.smoothstep(c, 11.6, 12.3);
    const play = 1 - look;
    body.current.scale.y = 1 + Math.sin(t * 1.7) * 0.006;
    head.current.rotation.set(
      (0.04 + Math.sin(t * 2.3) * 0.025) * play - look * 0.1,
      Math.sin(t * 0.9) * 0.09 * play - look * 1.45,
      Math.sin(t * 1.3) * 0.03,
    );
    right.current.rotation.y = (Math.sin(t * 2.1) + Math.sin(t * 5.3) * 0.5) * 0.05 * play;
    left.current.rotation.x = Math.max(0, Math.sin(t * 9)) * 0.03 * play;
  });
  return (
    <group position={[-1.62, 0, -1.72]}>
      <GamingChair />
      {[-1, 1].map((s) => (
        <group key={s}>
          <Limb from={[s * 0.18, 1.06, 0.05]} to={[s * 0.23, 1.08, -0.72]} r={0.155} color={JEANS} />
          <Limb from={[s * 0.23, 1.06, -0.74]} to={[s * 0.23, 0.24, -0.66]} r={0.12} color={JEANS} />
          <Soft size={[0.21, 0.15, 0.42]} color="#eceadf" position={[s * 0.23, 0.09, -0.76]} r={0.06} />
          <Soft size={[0.22, 0.045, 0.43]} color={RED} position={[s * 0.23, 0.03, -0.76]} r={0.02} />
        </group>
      ))}
      <group ref={body}>
        <mesh position={[0, 1.52, 0]} rotation-x={-0.1} scale={[1, 1, 0.68]} castShadow receiveShadow>
          <capsuleGeometry args={[0.37, 0.42, 12, 40]} />
          <meshStandardMaterial map={jersey} roughness={0.85} />
        </mesh>
        <Limb from={[0, 1.98, -0.06]} to={[0, 2.14, -0.07]} r={0.11} color={SKIN} />
        <group ref={head} position={[0, 2.4, -0.09]}>
          <Head />
        </group>
        <Limb from={[-0.36, 1.86, -0.05]} to={[-0.56, 1.64, -0.36]} r={0.125} map={jersey} />
        <Limb from={[0.36, 1.86, -0.05]} to={[0.58, 1.64, -0.36]} r={0.125} map={jersey} />
      </group>
      {/* Ön kollar dirsekten döner: solu klavyede, sağı farede. */}
      <group ref={left} position={[-0.56, 1.63, -0.36]}>
        <Limb from={[0, 0, 0]} to={[0.13, 0, -0.62]} r={0.08} color={SKIN} />
        <Ball at={[0.15, 0.005, -0.72]} size={[0.095, 0.055, 0.12]} color={SKIN} />
        {[-0.06, -0.02, 0.02, 0.06].map((x) => (
          <Limb key={x} from={[0.15 + x, 0, -0.79]} to={[0.15 + x * 1.15, -0.03, -0.86]} r={0.019} color={SKIN} />
        ))}
      </group>
      <group ref={right} position={[0.58, 1.63, -0.36]}>
        <Limb from={[0, 0, 0]} to={[0.08, 0, -0.58]} r={0.08} color={SKIN} />
        <Ball at={[0.09, 0.015, -0.69]} size={[0.09, 0.055, 0.12]} color={SKIN} />
        <Soft size={[0.15, 0.07, 0.25]} color="#eceadf" position={[0.1, -0.09, -0.76]} r={0.03} />
        {[-0.035, 0.035].map((x) => (
          <Limb key={x} from={[0.1 + x, 0, -0.77]} to={[0.1 + x, -0.035, -0.85]} r={0.021} color={SKIN} />
        ))}
      </group>
    </group>
  );
}
