"use client";

import { Canvas } from "@react-three/fiber";
import {
  OrbitControls,
  Environment,
  Lightformer,
  ContactShadows,
} from "@react-three/drei";
import { Capsule } from "@/components/three/Capsule";

/** Visionneuse 360° interactive (glisser pour tourner) du pod WeCap's. */
export default function CapsuleShowcaseCanvas() {
  return (
    <Canvas
      dpr={[1, 1.8]}
      camera={{ position: [4.6, 1.5, 5.8], fov: 42, near: 0.1, far: 60 }}
      gl={{ antialias: true, powerPreference: "high-performance" }}
    >
      <color attach="background" args={["#090a10"]} />
      <fog attach="fog" args={["#090a10", 12, 26]} />

      <ambientLight intensity={0.32} color="#8fa8cf" />
      <directionalLight position={[4, 6, 7]} intensity={0.95} color="#ecd9bb" />
      <directionalLight position={[-6, 3, -5]} intensity={0.5} color="#6f93c8" />
      <spotLight position={[0, 5, 7]} angle={0.7} penumbra={1} intensity={0.6} color="#f4c98a" />

      <Capsule />

      <ContactShadows position={[0, -1.78, 0]} opacity={0.6} scale={16} blur={3} far={5} color="#000206" />

      <Environment resolution={256}>
        <Lightformer intensity={1.3} color="#f4c98a" position={[2, 1, 5]} scale={[6, 5, 1]} />
        <Lightformer intensity={0.85} color="#aec6ea" position={[0, 5, -6]} scale={[10, 6, 1]} />
        <Lightformer intensity={0.6} color="#5f86bf" position={[-5, 0, 2]} scale={[4, 6, 1]} />
      </Environment>

      <OrbitControls
        target={[0, 0.1, 0]}
        enablePan={false}
        enableZoom
        minDistance={4.2}
        maxDistance={8.5}
        minPolarAngle={0.55}
        maxPolarAngle={1.65}
        autoRotate
        autoRotateSpeed={0.9}
        enableDamping
        dampingFactor={0.08}
      />
    </Canvas>
  );
}
