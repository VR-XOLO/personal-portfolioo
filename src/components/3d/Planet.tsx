import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

interface PlanetProps {
  reducedMotion: boolean;
}

/**
 * Generates a subtle, banded deep-space planet surface texture on an offscreen canvas.
 */
function createPlanetTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    const gradient = ctx.createLinearGradient(0, 0, 0, 256);
    gradient.addColorStop(0, '#0e1638');
    gradient.addColorStop(0.22, '#1e2b6b');
    gradient.addColorStop(0.42, '#312e81');
    gradient.addColorStop(0.55, '#4338ca');
    gradient.addColorStop(0.7, '#1d4ed8');
    gradient.addColorStop(0.86, '#172554');
    gradient.addColorStop(1, '#090e24');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 512, 256);

    // Subtle atmospheric cloud bands
    for (let i = 0; i < 28; i += 1) {
      const y = (i / 28) * 256;
      const height = 2 + (i % 4) * 2.5;
      const alpha = 0.04 + ((i * 7) % 10) * 0.012;
      ctx.fillStyle = i % 2 === 0 ? `rgba(129, 140, 248, ${alpha})` : `rgba(56, 189, 248, ${alpha})`;
      ctx.fillRect(0, y, 512, height);
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  return texture;
}

/**
 * Generates radial translucent ring bands texture for the ringed planet.
 */
function createRingTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 32;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    const grad = ctx.createLinearGradient(0, 0, 512, 0);
    grad.addColorStop(0, 'rgba(99, 102, 241, 0)');
    grad.addColorStop(0.18, 'rgba(129, 140, 248, 0.25)');
    grad.addColorStop(0.34, 'rgba(56, 189, 248, 0.55)');
    grad.addColorStop(0.48, 'rgba(199, 210, 254, 0.14)');
    grad.addColorStop(0.62, 'rgba(139, 92, 246, 0.58)');
    grad.addColorStop(0.82, 'rgba(99, 102, 241, 0.28)');
    grad.addColorStop(1, 'rgba(99, 102, 241, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 32);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

/**
 * Interactive 3D ringed planet with subtle atmosphere glow and gentle pointer tilt.
 */
export function Planet({ reducedMotion }: PlanetProps) {
  const groupRef = useRef<THREE.Group>(null);
  const planetRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const { pointer } = useThree();

  const planetTexture = useMemo(() => createPlanetTexture(), []);
  const ringTexture = useMemo(() => createRingTexture(), []);

  useEffect(() => {
    return () => {
      planetTexture.dispose();
      ringTexture.dispose();
    };
  }, [planetTexture, ringTexture]);

  // Adjust ring UV mapping radially so the linear gradient maps from inner to outer radius
  const ringGeometry = useMemo(() => {
    const geom = new THREE.RingGeometry(1.75, 2.95, 72, 1);
    const pos = geom.attributes.position;
    const uv = geom.attributes.uv;
    const v3 = new THREE.Vector3();

    for (let i = 0; i < pos.count; i += 1) {
      v3.fromBufferAttribute(pos, i);
      const radius = v3.length();
      const t = (radius - 1.75) / (2.95 - 1.75);
      uv.setXY(i, t, 0.5);
    }
    return geom;
  }, []);

  useEffect(() => {
    return () => ringGeometry.dispose();
  }, [ringGeometry]);

  useFrame((_, delta) => {
    if (reducedMotion || document.hidden) return;

    const clampedDelta = Math.min(delta, 0.05);

    if (planetRef.current) {
      planetRef.current.rotation.y += clampedDelta * 0.14;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z += clampedDelta * 0.03;
    }
    if (groupRef.current) {
      const targetX = pointer.y * 0.14;
      const targetY = pointer.x * 0.22;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        0.24 + targetX,
        0.04
      );
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetY,
        0.04
      );
    }
  });

  return (
    <group ref={groupRef} scale={0.9} rotation={[0.24, 0, -0.22]}>
      {/* Planet core */}
      <mesh ref={planetRef}>
        <sphereGeometry args={[1.32, 48, 48]} />
        <meshStandardMaterial
          map={planetTexture}
          roughness={0.68}
          metalness={0.14}
          emissive="#1e1b4b"
          emissiveIntensity={0.32}
        />
      </mesh>

      {/* Subtle atmospheric halo */}
      <mesh scale={1.08}>
        <sphereGeometry args={[1.32, 36, 36]} />
        <meshBasicMaterial
          color="#6366f1"
          transparent
          opacity={0.14}
          side={THREE.BackSide}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      {/* Planetary rings */}
      <mesh ref={ringRef} geometry={ringGeometry} rotation={[Math.PI / 2.25, 0, 0]}>
        <meshBasicMaterial
          map={ringTexture}
          transparent
          opacity={0.85}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}
