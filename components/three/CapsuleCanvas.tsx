"use client";

import { type MutableRefObject, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  Stars,
  ContactShadows,
  Environment,
  Lightformer,
  AdaptiveDpr,
} from "@react-three/drei";
import * as THREE from "three";
import { Capsule } from "@/components/three/Capsule";

const easeInOut = (t: number) =>
  t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
const easeIn = (t: number) => t * t;

/** Pilote la caméra à partir d'une progression de scroll 0→1 (lissée). */
function Rig({ progress }: { progress: MutableRefObject<number> }) {
  const { camera } = useThree();
  const smoothed = useRef(0);
  const ORBIT_END = 0.62;

  useFrame(() => {
    // lissage : la caméra rattrape la cible en douceur (anti-saccade)
    smoothed.current += (progress.current - smoothed.current) * 0.12;
    const p = smoothed.current;
    const cam = camera as THREE.PerspectiveCamera;

    if (p <= ORBIT_END) {
      // --- Phase A : tour complet (démarre face à l'ouverture lumineuse +Z) ---
      const t = p / ORBIT_END;
      const theta = THREE.MathUtils.lerp(0, Math.PI * 2, easeInOut(t)); // 360°, revient face à l'ouverture
      const radius = THREE.MathUtils.lerp(10.5, 6.6, t);
      const height = 1.5 + Math.sin(t * Math.PI) * 1.5;
      cam.position.set(Math.sin(theta) * radius, height, Math.cos(theta) * radius);
      cam.lookAt(0, 0.15, 0);
      cam.fov = 40;
    } else {
      // --- Phase B : on entre DANS la capsule par l'ouverture ---
      const t = (p - ORBIT_END) / (1 - ORBIT_END);
      const e = easeIn(t);
      const z = THREE.MathUtils.lerp(6.6, -0.95, e); // traverse l'ouverture (~z=1.25) vers l'intérieur
      const y = THREE.MathUtils.lerp(1.5, -0.18, e);
      cam.position.set(0, y, z);
      cam.lookAt(0, THREE.MathUtils.lerp(0.15, -0.4, e), THREE.MathUtils.lerp(0, -2.2, e));
      cam.fov = THREE.MathUtils.lerp(40, 74, e);
    }
    cam.updateProjectionMatrix();
  });

  return null;
}

export default function CapsuleCanvas({
  progress,
}: {
  progress: MutableRefObject<number>;
}) {
  return (
    <Canvas
      dpr={[1, 1.8]}
      gl={{ antialias: true, powerPreference: "high-performance" }}
      camera={{ position: [0, 1.5, 10.5], fov: 40, near: 0.1, far: 60 }}
      style={{ position: "absolute", inset: 0 }}
    >
      <color attach="background" args={["#090a10"]} />
      <fog attach="fog" args={["#090a10", 12, 30]} />

      {/* nuit cinématique : clé chaude de face, rim clair-de-lune froid, fill ambré */}
      <ambientLight intensity={0.3} color="#7e93b8" />
      <directionalLight position={[4, 6, 7]} intensity={0.95} color="#ecd9bb" />
      <directionalLight position={[-6, 3, -5]} intensity={0.55} color="#6f93c8" />
      <spotLight position={[0, 5, 7]} angle={0.7} penumbra={1} intensity={0.7} color="#f4c98a" />

      <Capsule />

      <Stars radius={70} depth={44} count={2400} factor={3} saturation={0} fade speed={0.4} />

      <ContactShadows
        position={[0, -1.78, 0]}
        opacity={0.6}
        scale={18}
        blur={3}
        far={5}
        color="#000206"
      />

      {/* réflexions studio (hors-ligne, sans HDR externe) */}
      <Environment resolution={256}>
        <Lightformer intensity={0.9} color="#aec6ea" position={[0, 5, -6]} scale={[10, 6, 1]} />
        <Lightformer intensity={1.3} color="#f4c98a" position={[2, 1, 5]} scale={[6, 5, 1]} />
        <Lightformer intensity={0.6} color="#5f86bf" position={[-5, 0, 2]} scale={[4, 6, 1]} />
      </Environment>

      <AdaptiveDpr pixelated />
      <Rig progress={progress} />
    </Canvas>
  );
}
