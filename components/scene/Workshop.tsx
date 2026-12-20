"use client";

import { ContactShadows, Environment, Html, Lightformer, PerformanceMonitor } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Bloom, EffectComposer, HueSaturation, N8AO, SMAA, ToneMapping, Vignette } from "@react-three/postprocessing";
import { ToneMappingMode } from "postprocessing";
import { useEffect, useMemo, useRef, useState, type ReactNode, type RefObject } from "react";
import * as THREE from "three";
import type { Player, Split } from "@/lib/teams";
import { order, shots, type ChapterId, type Shot } from "./chapters";
import { Gamer } from "./Gamer";
import { DiceTable, MusicCorner, PitchTable } from "./Leisure";
import { MakerCorner, RobotCar } from "./Maker";
import { Desk, Diploma, Room, Shelf } from "./Office";
import { Plant } from "./primitives";
import { canvasTexture } from "./textures";

const { degToRad, lerp, smootherstep } = THREE.MathUtils;

const pose = (s: Shot, portrait: boolean) => [
  ...s.target,
  degToRad(s.az),
  degToRad(s.el),
  s.dist * (portrait ? (s === shots.giris ? 1.7 : 1.45) : 1),
];

function CameraRig({ progress }: { progress: RefObject<number> }) {
  const camera = useThree((s) => s.camera) as THREE.PerspectiveCamera;
  const cur = useRef<number[] | null>(null);
  useFrame(({ size, pointer }, dt) => {
    const portrait = size.width < 900;
    const p = progress.current;
    const i = Math.min(Math.floor(p), order.length - 1);
    const j = Math.min(i + 1, order.length - 1);
    // Durakların çevresinde bekle, aralarında yumuşakça süzül.
    const t = smootherstep(p - i, 0.15, 0.85);
    const to = pose(shots[order[j]], portrait);
    const want = pose(shots[order[i]], portrait).map((v, k) => lerp(v, to[k], t));
    if (!portrait) {
      want[3] += pointer.x * 0.045;
      want[4] -= pointer.y * 0.025;
    }
    const k = 1 - Math.exp(-Math.min(dt, 0.1) * 8);
    cur.current = cur.current ? cur.current.map((v, n) => lerp(v, want[n], k)) : want;
    const [x, y, z, az, el, d] = cur.current;
    camera.position.set(x + d * Math.cos(el) * Math.sin(az), y + d * Math.sin(el), z + d * Math.cos(el) * Math.cos(az));
    camera.lookAt(x, y, z);
    // Metne yer aç: masaüstünde sahne sağa, telefonda yukarı kayar.
    const { width: w, height: h } = size;
    if (portrait) camera.setViewOffset(w, h, 0, h * 0.2, w, h);
    else camera.setViewOffset(w, h, -w * 0.2, 0, w, h);
  });
  return null;
}

const backdrop = () =>
  canvasTexture(1024, 640, (c) => {
    c.fillStyle = "#5a0c17";
    c.fillRect(0, 0, 1024, 640);
    const g = c.createRadialGradient(700, 300, 0, 700, 300, 620);
    g.addColorStop(0, "#b82b3b");
    g.addColorStop(0.5, "#8f1826");
    g.addColorStop(1, "#5a0c17");
    c.fillStyle = g;
    c.fillRect(0, 0, 1024, 640);
  }).texture;

/**
 * Açılış anı: odada önce yalnızca ekranlar parlar, sonra ışıklar sırayla yanar.
 */
function LightsUp() {
  const scene = useThree((s) => s.scene);
  const lights = useRef<{ light: THREE.Light; full: number }[]>([]);
  const time = useRef(0);
  useEffect(() => {
    scene.traverse((o) => {
      if (o instanceof THREE.Light) lights.current.push({ light: o, full: o.intensity });
    });
    // Küçük lambalar önce, odayı dolduran ana ışıklar en son.
    lights.current.sort((a, b) => Number(b.light instanceof THREE.PointLight) - Number(a.light instanceof THREE.PointLight));
    return () => {
      lights.current.forEach((l) => (l.light.intensity = l.full));
      lights.current = [];
    };
  }, [scene]);
  useFrame((_, dt) => {
    if (time.current > 4) return;
    time.current += Math.min(dt, 0.1);
    lights.current.forEach(({ light, full }, i) => {
      light.intensity = full * smootherstep(time.current - 0.4 - i * 0.13, 0, 1.1);
    });
    scene.environmentIntensity = 0.08 + 0.37 * smootherstep(time.current, 1.2, 3);
  });
  return null;
}

type HotspotProps = {
  to: ChapterId;
  label: string;
  at: [number, number, number];
  active: boolean;
  onVisit: (id: ChapterId) => void;
  children: ReactNode;
};

function Hotspot({ to, label, at, active, onVisit, children }: HotspotProps) {
  const [hover, setHover] = useState(false);
  const show = active && hover;
  useEffect(() => {
    if (!show) return;
    document.body.style.cursor = "pointer";
    return () => void (document.body.style.cursor = "");
  }, [show]);
  return (
    <group
      onPointerOver={(e) => {
        e.stopPropagation();
        setHover(true);
      }}
      onPointerOut={() => setHover(false)}
      onClick={(e) => {
        if (!active || e.delta > 6) return;
        e.stopPropagation();
        onVisit(to);
      }}
    >
      {children}
      {show && (
        <Html position={at} center zIndexRange={[5, 0]} className="hotspot">
          {label}
        </Html>
      )}
    </group>
  );
}

type Props = {
  progress: RefObject<number>;
  players: Player[];
  split: Split;
  exploring: boolean;
  onVisit: (id: ChapterId) => void;
  onReady: () => void;
};

export default function Workshop({ progress, players, split, exploring, onVisit, onReady }: Props) {
  const [maxDpr, setMaxDpr] = useState(1.75);
  const [effects, setEffects] = useState(() => innerWidth >= 900);
  const background = useMemo(backdrop, []);
  const spot = { active: exploring, onVisit };
  return (
    <Canvas
      shadows="percentage"
      dpr={[1, maxDpr]}
      camera={{ fov: 24, near: 1, far: 70, position: [15, 12, 16] }}
      gl={{ antialias: !effects, powerPreference: "high-performance" }}
      onCreated={({ gl }) => {
        gl.localClippingEnabled = true;
        gl.toneMapping = THREE.NeutralToneMapping;
        gl.toneMappingExposure = 1.45;
        requestAnimationFrame(() => requestAnimationFrame(onReady));
      }}
    >
      <primitive attach="background" object={background} />
      <PerformanceMonitor
        onDecline={() => {
          // Önce çözünürlükten, yetmezse efektlerden vazgeç.
          if (maxDpr > 1) setMaxDpr(1);
          else setEffects(false);
        }}
      />
      <LightsUp />
      <CameraRig progress={progress} />
      <hemisphereLight args={["#c5c4ee", "#5d4636", 0.95]} />
      <directionalLight
        position={[7, 11, 8]}
        intensity={2.3}
        color="#ffe3bd"
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-bias={-0.0004}
        shadow-normalBias={0.03}
        shadow-radius={5}
        shadow-camera-left={-9}
        shadow-camera-right={9}
        shadow-camera-top={9}
        shadow-camera-bottom={-9}
      />
      <Environment resolution={128} frames={1} environmentIntensity={0.5}>
        <Lightformer form="rect" intensity={2.5} color="#ffe2b8" position={[6, 6, 5]} scale={[6, 6, 1]} target={[0, 0, 0]} />
        <Lightformer form="rect" intensity={1.6} color="#b7a3ff" position={[-7, 4, 4]} scale={[4, 8, 1]} target={[0, 0, 0]} />
        <Lightformer form="rect" intensity={1} color="#e4efff" position={[0, 8, -4]} scale={[8, 4, 1]} target={[0, 0, 0]} />
      </Environment>

      <Room />
      <Shelf />
      <Gamer />
      <Diploma />
      <Plant position={[-4.3, 0, -0.35]} scale={1.5} />
      <Hotspot {...spot} to="kariyer" label="Kariyer ve yazılım" at={[-1.6, 3.2, -2.8]}>
        <Desk />
      </Hotspot>
      <Hotspot {...spot} to="saha" label="Takımları dengele" at={[1.7, 2, 1.4]}>
        <PitchTable players={players} split={split} />
      </Hotspot>
      <Hotspot {...spot} to="uretim" label="3D baskı ve robotik" at={[3.2, 3, -2.8]}>
        <MakerCorner />
        <RobotCar />
      </Hotspot>
      <Hotspot {...spot} to="masa-disi" label="Müzik ve hikâye" at={[-4.3, 3.2, 1.6]}>
        <MusicCorner />
        <DiceTable />
      </Hotspot>
      <ContactShadows position={[0, -0.54, 0]} scale={24} blur={2.6} opacity={0.55} far={3} color="#1c0307" frames={1} />
      {effects && (
        <EffectComposer multisampling={0}>
          <N8AO halfRes aoRadius={0.7} distanceFalloff={0.6} intensity={2.6} color="#140a10" />
          <Bloom mipmapBlur intensity={0.55} luminanceThreshold={1.25} luminanceSmoothing={0.25} radius={0.7} />
          <ToneMapping mode={ToneMappingMode.NEUTRAL} />
          <HueSaturation saturation={-0.14} />
          <Vignette offset={0.25} darkness={0.28} />
          <SMAA />
        </EffectComposer>
      )}
    </Canvas>
  );
}
