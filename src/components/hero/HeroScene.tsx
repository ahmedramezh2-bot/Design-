'use client';

import { useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Float, Lightformer, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

/** Slowly rotating, mouse-reactive chrome crystal — the studio's "object of craft". */
function Crystal() {
  const group = useRef<THREE.Group>(null);
  const mesh = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (!group.current) return;
    const { pointer } = state;
    // Ease group toward a tilt driven by the pointer — subtle, weighted.
    group.current.rotation.y = THREE.MathUtils.damp(
      group.current.rotation.y,
      pointer.x * 0.6,
      2,
      delta
    );
    group.current.rotation.x = THREE.MathUtils.damp(
      group.current.rotation.x,
      -pointer.y * 0.4,
      2,
      delta
    );
    if (mesh.current) mesh.current.rotation.z += delta * 0.08;
  });

  return (
    <group ref={group}>
      <Float speed={1.4} rotationIntensity={0.5} floatIntensity={1.1}>
        <mesh ref={mesh} scale={1.55}>
          <icosahedronGeometry args={[1, 6]} />
          <MeshDistortMaterial
            color="#141414"
            metalness={0.95}
            roughness={0.14}
            distort={0.32}
            speed={1.4}
            envMapIntensity={1.4}
          />
        </mesh>
        {/* hairline wireframe shell — the "geometry beneath the surface" */}
        <mesh scale={1.62}>
          <icosahedronGeometry args={[1, 2]} />
          <meshBasicMaterial color="#ededed" wireframe transparent opacity={0.06} />
        </mesh>
      </Float>
    </group>
  );
}

/** Lightweight floating dust — depth without GPU cost. */
function Dust({ count = 260 }: { count?: number }) {
  const ref = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 14;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 9;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 8;
    }
    return arr;
  }, [count]);

  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.rotation.y += delta * 0.02;
      ref.current.position.y = Math.sin(state.clock.elapsedTime * 0.15) * 0.2;
    }
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.02}
        color="#cfcfcf"
        transparent
        opacity={0.5}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

/** Very subtle continuous camera drift for a living, cinematic frame. */
function CameraRig() {
  const { camera } = useThree();
  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    camera.position.x = THREE.MathUtils.damp(camera.position.x, Math.sin(t * 0.1) * 0.35, 1.5, delta);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, Math.cos(t * 0.12) * 0.2, 1.5, delta);
    camera.lookAt(0, 0, 0);
  });
  return null;
}

export default function HeroScene() {
  return (
    <Canvas
      dpr={[1, 1.8]}
      camera={{ position: [0, 0, 5], fov: 38 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      className="!absolute inset-0"
    >
      <color attach="background" args={['#0b0b0b']} />
      <fog attach="fog" args={['#0b0b0b', 6, 13]} />

      <ambientLight intensity={0.3} />
      <directionalLight position={[4, 6, 5]} intensity={1.1} />
      <directionalLight position={[-5, -2, -4]} intensity={0.4} color="#8a8a8a" />

      <Crystal />
      <Dust />
      <CameraRig />

      {/* Self-contained studio environment — no external HDR fetch, offline-safe */}
      <Environment resolution={256}>
        <group rotation={[0, 0, 1]}>
          <Lightformer form="rect" intensity={2.2} position={[0, 3, 3]} scale={[6, 3, 1]} color="#ffffff" />
          <Lightformer form="rect" intensity={0.8} position={[-4, 0, 2]} scale={[3, 6, 1]} color="#a0a0a0" />
          <Lightformer form="ring" intensity={1.4} position={[3, 1, 4]} scale={2} color="#ededed" />
          <Lightformer form="circle" intensity={0.6} position={[0, -3, 2]} scale={4} color="#5a5a5a" />
        </group>
      </Environment>
    </Canvas>
  );
}
