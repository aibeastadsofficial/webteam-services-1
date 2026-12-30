"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function WireframeCore() {
  const outerRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const accentRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (outerRef.current) {
      outerRef.current.rotation.x = t * 0.14;
      outerRef.current.rotation.y = t * 0.22;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z = -t * 0.18;
      ringRef.current.rotation.x = Math.sin(t * 0.3) * 0.35;
    }
    if (accentRef.current) {
      accentRef.current.position.y = Math.sin(t * 0.9) * 0.25;
      accentRef.current.rotation.y = -t * 0.35;
    }
  });

  return (
    <group>
      <mesh ref={outerRef} scale={2.1}>
        <icosahedronGeometry args={[1, 1]} />
        <meshBasicMaterial
          color="#111111"
          wireframe
          transparent
          opacity={0.14}
        />
      </mesh>
      <mesh ref={ringRef} scale={2.75}>
        <torusGeometry args={[1, 0.014, 16, 100]} />
        <meshBasicMaterial color="#FF5C00" transparent opacity={0.45} />
      </mesh>
      <mesh ref={accentRef} position={[1.4, 0.6, -0.8]} scale={0.55}>
        <octahedronGeometry args={[1, 0]} />
        <meshBasicMaterial
          color="#009FE3"
          wireframe
          transparent
          opacity={0.35}
        />
      </mesh>
    </group>
  );
}

export default function HeroAmbientCanvas() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 opacity-85"
    >
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 6], fov: 45 }}
        gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
      >
        <ambientLight intensity={0.8} />
        <WireframeCore />
      </Canvas>
    </div>
  );
}
