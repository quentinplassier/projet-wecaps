"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import type { PointLight } from "three";

/**
 * Capsule de repos WeCap's — pod BOIS individuel, structuré d'après le rendu HF
 * (FLUX.1-Krea-dev) : coque chêne arrondie sur socle sombre, OUVERTURE OVALE
 * cerclée de laiton + bandeau LED chaud, hublot latéral, intérieur (lit une
 * place, oreiller, couette, lampe de chevet, panneau de commande).
 * La caméra traverse l'ouverture ovale pour entrer dans la capsule.
 */
export function Capsule() {
  const glow = useRef<PointLight>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (glow.current) glow.current.intensity = 8 + Math.sin(t * 1.1) * 1.6;
  });

  const wood = "#b88a52";
  const woodDark = "#8a5f33";
  const linen = "#efe7da";

  return (
    <group position={[0, 0.1, 0]}>
      {/* ---------------- Socle + accès ---------------- */}
      <RoundedBox args={[4.4, 0.45, 3.0]} radius={0.1} smoothness={3} position={[0, -1.6, 0]}>
        <meshStandardMaterial color="#0c0e15" roughness={0.7} />
      </RoundedBox>
      <mesh position={[0, -1.38, 1.45]}>
        <boxGeometry args={[3.8, 0.03, 0.03]} />
        <meshStandardMaterial color="#eaa84e" emissive="#eaa84e" emissiveIntensity={2} toneMapped={false} />
      </mesh>
      <RoundedBox args={[1.1, 0.14, 0.42]} radius={0.05} smoothness={2} position={[0, -1.46, 1.75]}>
        <meshStandardMaterial color="#15171f" roughness={0.6} />
      </RoundedBox>

      {/* ---------------- Coque bois (tube arrondi) ---------------- */}
      <RoundedBox args={[4.2, 0.3, 2.9]} radius={0.14} smoothness={4} position={[0, 1.15, 0]}>
        <meshPhysicalMaterial color={wood} roughness={0.5} clearcoat={0.3} clearcoatRoughness={0.5} />
      </RoundedBox>
      <RoundedBox args={[3.9, 2.5, 0.22]} radius={0.1} smoothness={3} position={[0, 0, -1.25]}>
        <meshPhysicalMaterial color={wood} roughness={0.55} clearcoat={0.25} />
      </RoundedBox>
      <RoundedBox args={[4.0, 0.28, 2.9]} radius={0.12} smoothness={3} position={[0, -1.15, 0]}>
        <meshStandardMaterial color={woodDark} roughness={0.7} />
      </RoundedBox>
      <RoundedBox args={[0.3, 2.6, 2.9]} radius={0.14} smoothness={4} position={[-2.0, 0, 0]}>
        <meshPhysicalMaterial color={wood} roughness={0.5} clearcoat={0.3} />
      </RoundedBox>
      <RoundedBox args={[0.3, 2.6, 2.9]} radius={0.14} smoothness={4} position={[2.0, 0, 0]}>
        <meshPhysicalMaterial color={wood} roughness={0.5} clearcoat={0.3} />
      </RoundedBox>

      {/* ---------------- Façade bois (cadre de l'ouverture) ---------------- */}
      <RoundedBox args={[4.0, 0.65, 0.5]} radius={0.18} smoothness={4} position={[0, 1.0, 1.2]}>
        <meshPhysicalMaterial color={wood} roughness={0.42} clearcoat={0.45} />
      </RoundedBox>
      <RoundedBox args={[4.0, 0.65, 0.5]} radius={0.18} smoothness={4} position={[0, -1.0, 1.2]}>
        <meshPhysicalMaterial color={wood} roughness={0.42} clearcoat={0.45} />
      </RoundedBox>
      <RoundedBox args={[0.95, 2.6, 0.5]} radius={0.2} smoothness={4} position={[-1.55, 0, 1.2]}>
        <meshPhysicalMaterial color={wood} roughness={0.42} clearcoat={0.45} />
      </RoundedBox>
      <RoundedBox args={[0.95, 2.6, 0.5]} radius={0.2} smoothness={4} position={[1.55, 0, 1.2]}>
        <meshPhysicalMaterial color={wood} roughness={0.42} clearcoat={0.45} />
      </RoundedBox>

      {/* ouverture ovale : anneau laiton + cove LED chaud */}
      <mesh position={[0, 0, 1.32]} scale={[1.55, 1.0, 0.5]}>
        <torusGeometry args={[0.6, 0.075, 18, 80]} />
        <meshStandardMaterial color="#d6a55f" metalness={0.85} roughness={0.28} />
      </mesh>
      <mesh position={[0, 0, 1.36]} scale={[1.55, 1.0, 0.5]}>
        <torusGeometry args={[0.54, 0.04, 16, 80]} />
        <meshStandardMaterial color="#f6c177" emissive="#f6c177" emissiveIntensity={3} toneMapped={false} />
      </mesh>

      {/* plaque de marque sous l'ouverture */}
      <mesh position={[0, -1.0, 1.48]}>
        <boxGeometry args={[0.5, 0.14, 0.03]} />
        <meshStandardMaterial color="#d6a55f" metalness={0.8} roughness={0.3} />
      </mesh>

      {/* ---------------- Hublot latéral (gauche) ---------------- */}
      <mesh position={[-2.05, 0.2, 0.2]} rotation={[0, Math.PI / 2, 0]}>
        <torusGeometry args={[0.4, 0.05, 14, 48]} />
        <meshStandardMaterial color="#d6a55f" metalness={0.85} roughness={0.28} />
      </mesh>
      <mesh position={[-2.07, 0.2, 0.2]} rotation={[0, Math.PI / 2, 0]}>
        <torusGeometry args={[0.36, 0.022, 12, 48]} />
        <meshStandardMaterial color="#f6c177" emissive="#f6c177" emissiveIntensity={2.2} toneMapped={false} />
      </mesh>
      <mesh position={[-2.0, 0.2, 0.2]} rotation={[0, -Math.PI / 2, 0]}>
        <circleGeometry args={[0.38, 40]} />
        <meshStandardMaterial color="#2a1c0e" emissive="#7a4e1e" emissiveIntensity={0.6} roughness={0.5} />
      </mesh>

      {/* ---------------- Intérieur ---------------- */}
      <mesh position={[0, 0, -1.13]}>
        <planeGeometry args={[3.6, 2.3]} />
        <meshStandardMaterial color={woodDark} emissive="#3a2812" emissiveIntensity={0.55} roughness={0.85} />
      </mesh>
      <RoundedBox args={[3.3, 0.34, 1.9]} radius={0.12} smoothness={3} position={[0, -0.8, -0.05]}>
        <meshStandardMaterial color={linen} roughness={0.9} />
      </RoundedBox>
      <RoundedBox args={[1.1, 0.3, 1.9]} radius={0.1} smoothness={3} position={[0.95, -0.56, -0.05]}>
        <meshStandardMaterial color="#ddcfb8" roughness={0.95} />
      </RoundedBox>
      <RoundedBox args={[1.0, 0.28, 1.3]} radius={0.13} smoothness={3} position={[-1.1, -0.48, -0.1]}>
        <meshStandardMaterial color="#faf7f1" roughness={0.85} />
      </RoundedBox>

      {/* lampe de chevet */}
      <mesh position={[-1.45, -0.32, -0.78]}>
        <boxGeometry args={[0.45, 0.05, 0.5]} />
        <meshStandardMaterial color={wood} roughness={0.6} />
      </mesh>
      <mesh position={[-1.45, -0.18, -0.8]}>
        <cylinderGeometry args={[0.03, 0.045, 0.2, 12]} />
        <meshStandardMaterial color="#3a2c1a" roughness={0.5} />
      </mesh>
      <mesh position={[-1.45, 0.0, -0.8]}>
        <cylinderGeometry args={[0.1, 0.13, 0.18, 18]} />
        <meshStandardMaterial color="#fff0d4" emissive="#f6c177" emissiveIntensity={2.6} toneMapped={false} />
      </mesh>

      {/* panneau de commande mural + boutons */}
      <RoundedBox args={[0.36, 0.24, 0.04]} radius={0.02} smoothness={2} position={[-0.2, 0.1, -1.1]}>
        <meshStandardMaterial color="#14161c" roughness={0.45} />
      </RoundedBox>
      {[-0.07, 0.07].map((dx, i) => (
        <mesh key={`btn${i}`} position={[-0.2 + dx, 0.1, -1.06]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.028, 0.028, 0.02, 12]} />
          <meshStandardMaterial
            color={i === 0 ? "#f6c177" : "#93b3dd"}
            emissive={i === 0 ? "#f6c177" : "#93b3dd"}
            emissiveIntensity={2}
            toneMapped={false}
          />
        </mesh>
      ))}

      {/* liseré LED bas intérieur */}
      <mesh position={[0, -1.0, 0.7]}>
        <boxGeometry args={[3.0, 0.04, 0.04]} />
        <meshStandardMaterial color="#eaa84e" emissive="#eaa84e" emissiveIntensity={1.8} toneMapped={false} />
      </mesh>

      <pointLight ref={glow} position={[0, 0.1, 0.2]} color="#f4b86a" intensity={8} distance={11} decay={2} />
    </group>
  );
}
