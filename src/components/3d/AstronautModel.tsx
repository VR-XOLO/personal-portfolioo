import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { RoundedBox } from '@react-three/drei';
import * as THREE from 'three';

interface AstronautModelProps {
  reducedMotion: boolean;
}

/**
 * Generates a subtle horizontal ribbed fabric bump texture for the EVA pressure suit.
 */
function createSuitBumpTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.fillStyle = '#808080';
    ctx.fillRect(0, 0, 256, 256);

    for (let y = 0; y < 256; y += 12) {
      const grad = ctx.createLinearGradient(0, y, 0, y + 12);
      grad.addColorStop(0, '#5a5a5a');
      grad.addColorStop(0.5, '#c8c8c8');
      grad.addColorStop(1, '#5a5a5a');
      ctx.fillStyle = grad;
      ctx.fillRect(0, y, 256, 12);
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(2, 4);
  return texture;
}

/**
 * Sculpted 3D EVA Astronaut model with gold-amber reflective visor,
 * red collar & knee bands, chest control module, PLSS backpack, and zero-G float animation.
 */
export function AstronautModel({ reducedMotion }: AstronautModelProps) {
  const rootRef = useRef<THREE.Group>(null);
  const leftArmRef = useRef<THREE.Group>(null);
  const rightArmRef = useRef<THREE.Group>(null);
  const leftLegRef = useRef<THREE.Group>(null);
  const rightLegRef = useRef<THREE.Group>(null);
  const { pointer } = useThree();

  const suitBump = useMemo(() => createSuitBumpTexture(), []);

  // Curved oxygen umbilical hose connecting backpack to chest module
  const hoseGeometry = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.22, 0.44, -0.26),
      new THREE.Vector3(0.32, 0.56, -0.04),
      new THREE.Vector3(0.28, 0.46, 0.24),
      new THREE.Vector3(0.16, 0.34, 0.32),
    ]);
    return new THREE.TubeGeometry(curve, 24, 0.024, 10, false);
  }, []);

  useEffect(() => {
    return () => {
      suitBump.dispose();
      hoseGeometry.dispose();
    };
  }, [suitBump, hoseGeometry]);

  const suitMatProps = {
    color: '#ebe7e0',
    roughness: 0.72,
    metalness: 0.05,
    bumpMap: suitBump,
    bumpScale: 0.015,
  };

  const hardShellMatProps = {
    color: '#ded9d0',
    roughness: 0.45,
    metalness: 0.12,
  };

  useFrame((state, delta) => {
    if (reducedMotion || document.hidden) return;

    const t = state.clock.getElapsedTime();
    const clampedDelta = Math.min(delta, 0.05);

    if (rootRef.current) {
      // Zero-G float bobbing + smooth showcase rotation
      rootRef.current.position.y = Math.sin(t * 1.4) * 0.12 - 0.08;
      rootRef.current.rotation.y += clampedDelta * 0.55;

      const targetX = pointer.y * 0.14;
      const targetZ = -pointer.x * 0.1 + Math.sin(t * 0.9) * 0.05;
      rootRef.current.rotation.x = THREE.MathUtils.lerp(
        rootRef.current.rotation.x,
        0.08 + targetX,
        0.05
      );
      rootRef.current.rotation.z = THREE.MathUtils.lerp(
        rootRef.current.rotation.z,
        targetZ,
        0.05
      );
    }

    // Subtle zero-gravity limb drift
    if (leftArmRef.current) {
      leftArmRef.current.rotation.z = 0.42 + Math.sin(t * 1.5) * 0.06;
      leftArmRef.current.rotation.x = -0.18 + Math.cos(t * 1.2) * 0.05;
    }
    if (rightArmRef.current) {
      rightArmRef.current.rotation.z = -0.42 - Math.sin(t * 1.5 + 0.6) * 0.06;
      rightArmRef.current.rotation.x = -0.12 + Math.sin(t * 1.3) * 0.05;
    }
    if (leftLegRef.current) {
      leftLegRef.current.rotation.x = 0.1 + Math.sin(t * 1.3) * 0.05;
    }
    if (rightLegRef.current) {
      rightLegRef.current.rotation.x = -0.06 + Math.cos(t * 1.3) * 0.05;
    }
  });

  return (
    <group ref={rootRef} scale={0.95} rotation={[0.06, -0.35, 0]}>
      {/* === HELMET & GOLD VISOR === */}
      <group position={[0, 0.96, 0]}>
        {/* Outer white helmet shell (shifted slightly back so front visor sits cleanly proud) */}
        <mesh position={[0, 0, -0.03]}>
          <sphereGeometry args={[0.34, 36, 36]} />
          <meshStandardMaterial {...hardShellMatProps} roughness={0.32} />
        </mesh>

        {/* Top/back helmet sun-visor brow hood */}
        <mesh position={[0, 0.05, -0.04]} rotation={[-0.75, 0, 0]}>
          <sphereGeometry args={[0.355, 32, 24, 0, Math.PI * 2, 0, Math.PI * 0.48]} />
          <meshStandardMaterial color="#e5e1d8" roughness={0.38} metalness={0.1} />
        </mesh>

        {/* Prominent glossy copper-gold reflective visor */}
        <mesh position={[0, 0.01, 0.13]} scale={[0.96, 0.88, 0.92]}>
          <sphereGeometry args={[0.27, 40, 40]} />
          <meshPhysicalMaterial
            color="#d97724"
            metalness={0.86}
            roughness={0.14}
            clearcoat={1}
            clearcoatRoughness={0.08}
            emissive="#7c2d12"
            emissiveIntensity={0.42}
          />
        </mesh>

        {/* Crimson neck seal ring */}
        <mesh position={[0, -0.28, -0.01]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.21, 0.044, 14, 36]} />
          <meshStandardMaterial color="#c81e1e" roughness={0.42} metalness={0.2} />
        </mesh>
      </group>

      {/* === TORSO & CHEST CONTROL MODULE === */}
      <group position={[0, 0.25, 0]}>
        {/* Main torso suit */}
        <RoundedBox args={[0.62, 0.76, 0.44]} radius={0.18} smoothness={4}>
          <meshStandardMaterial {...suitMatProps} />
        </RoundedBox>

        {/* Pelvis / lower harness */}
        <mesh position={[0, -0.34, 0]}>
          <cylinderGeometry args={[0.28, 0.24, 0.18, 24]} />
          <meshStandardMaterial {...suitMatProps} />
        </mesh>

        {/* Charcoal harness straps */}
        <mesh position={[-0.17, 0.16, 0.22]} rotation={[0, 0, 0.06]}>
          <boxGeometry args={[0.055, 0.48, 0.025]} />
          <meshStandardMaterial color="#374151" roughness={0.7} />
        </mesh>
        <mesh position={[0.17, 0.16, 0.22]} rotation={[0, 0, -0.06]}>
          <boxGeometry args={[0.055, 0.48, 0.025]} />
          <meshStandardMaterial color="#374151" roughness={0.7} />
        </mesh>
        {/* Waist strap */}
        <mesh position={[0, -0.22, 0.02]}>
          <boxGeometry args={[0.64, 0.055, 0.46]} />
          <meshStandardMaterial color="#4b5563" roughness={0.7} />
        </mesh>

        {/* Metallic shoulder strap buckles */}
        <mesh position={[-0.17, 0.28, 0.235]}>
          <boxGeometry args={[0.075, 0.075, 0.03]} />
          <meshStandardMaterial color="#94a3b8" metalness={0.65} roughness={0.3} />
        </mesh>
        <mesh position={[0.17, 0.28, 0.235]}>
          <boxGeometry args={[0.075, 0.075, 0.03]} />
          <meshStandardMaterial color="#94a3b8" metalness={0.65} roughness={0.3} />
        </mesh>

        {/* Chest Display & Control Module (DCM) */}
        <RoundedBox
          args={[0.34, 0.24, 0.14]}
          radius={0.03}
          smoothness={3}
          position={[0, 0.1, 0.23]}
        >
          <meshStandardMaterial {...hardShellMatProps} />
        </RoundedBox>
        {/* DCM sub-panel */}
        <RoundedBox
          args={[0.14, 0.14, 0.05]}
          radius={0.015}
          smoothness={2}
          position={[-0.07, 0.1, 0.305]}
        >
          <meshStandardMaterial color="#d4cfc5" roughness={0.5} />
        </RoundedBox>

        {/* Red chest indicator toggle */}
        <mesh position={[0, 0.3, 0.24]}>
          <cylinderGeometry args={[0.012, 0.012, 0.06, 10]} />
          <meshStandardMaterial color="#dc2626" roughness={0.4} />
        </mesh>

        {/* Twin royal-blue chest valve ports */}
        <mesh position={[-0.15, -0.09, 0.23]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.048, 0.048, 0.05, 18]} />
          <meshStandardMaterial color="#1d4ed8" roughness={0.35} metalness={0.25} />
        </mesh>
        <mesh position={[0.15, -0.09, 0.23]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.048, 0.048, 0.05, 18]} />
          <meshStandardMaterial color="#1d4ed8" roughness={0.35} metalness={0.25} />
        </mesh>

        {/* Umbilical hose */}
        <mesh geometry={hoseGeometry}>
          <meshStandardMaterial color="#e5e0d6" roughness={0.6} />
        </mesh>
      </group>

      {/* === PLSS LIFE-SUPPORT BACKPACK === */}
      <group position={[0, 0.36, -0.34]}>
        <RoundedBox args={[0.58, 0.88, 0.3]} radius={0.08} smoothness={4}>
          <meshStandardMaterial {...hardShellMatProps} />
        </RoundedBox>
        {/* Upper oxygen cowl */}
        <RoundedBox
          args={[0.48, 0.24, 0.22]}
          radius={0.06}
          smoothness={3}
          position={[0, 0.42, 0.02]}
        >
          <meshStandardMaterial color="#e6e1d8" roughness={0.42} />
        </RoundedBox>
        {/* Side utility pods */}
        <RoundedBox
          args={[0.12, 0.36, 0.2]}
          radius={0.03}
          smoothness={2}
          position={[-0.31, -0.18, 0.04]}
        >
          <meshStandardMaterial color="#cfc9be" roughness={0.5} />
        </RoundedBox>
        <RoundedBox
          args={[0.12, 0.36, 0.2]}
          radius={0.03}
          smoothness={2}
          position={[0.31, -0.18, 0.04]}
        >
          <meshStandardMaterial color="#cfc9be" roughness={0.5} />
        </RoundedBox>
        {/* Subtle glowing cyan status LED on backpack */}
        <mesh position={[0, 0.24, -0.155]}>
          <sphereGeometry args={[0.028, 12, 12]} />
          <meshBasicMaterial color="#38bdf8" />
        </mesh>
      </group>

      {/* === LEFT ARM & GLOVE === */}
      <group ref={leftArmRef} position={[-0.36, 0.5, 0]} rotation={[0, 0, 0.42]}>
        {/* Upper arm */}
        <mesh position={[-0.08, -0.22, 0]}>
          <capsuleGeometry args={[0.105, 0.32, 10, 18]} />
          <meshStandardMaterial {...suitMatProps} />
        </mesh>
        {/* Forearm */}
        <group position={[-0.12, -0.46, 0.04]} rotation={[0.35, 0, 0.14]}>
          <mesh position={[0, -0.16, 0]}>
            <capsuleGeometry args={[0.092, 0.26, 10, 18]} />
            <meshStandardMaterial {...suitMatProps} />
          </mesh>
          {/* Wrist ring */}
          <mesh position={[0, -0.32, 0]}>
            <cylinderGeometry args={[0.09, 0.09, 0.04, 18]} />
            <meshStandardMaterial color="#94a3b8" metalness={0.5} roughness={0.35} />
          </mesh>
          {/* Glove */}
          <RoundedBox
            args={[0.14, 0.16, 0.11]}
            radius={0.045}
            smoothness={3}
            position={[0, -0.42, 0.01]}
          >
            <meshStandardMaterial color="#f1eee8" roughness={0.55} />
          </RoundedBox>
        </group>
      </group>

      {/* === RIGHT ARM & GLOVE === */}
      <group ref={rightArmRef} position={[0.36, 0.5, 0]} rotation={[0, 0, -0.42]}>
        <mesh position={[0.08, -0.22, 0]}>
          <capsuleGeometry args={[0.105, 0.32, 10, 18]} />
          <meshStandardMaterial {...suitMatProps} />
        </mesh>
        <group position={[0.12, -0.46, 0.04]} rotation={[0.32, 0, -0.14]}>
          <mesh position={[0, -0.16, 0]}>
            <capsuleGeometry args={[0.092, 0.26, 10, 18]} />
            <meshStandardMaterial {...suitMatProps} />
          </mesh>
          <mesh position={[0, -0.32, 0]}>
            <cylinderGeometry args={[0.09, 0.09, 0.04, 18]} />
            <meshStandardMaterial color="#94a3b8" metalness={0.5} roughness={0.35} />
          </mesh>
          <RoundedBox
            args={[0.14, 0.16, 0.11]}
            radius={0.045}
            smoothness={3}
            position={[0, -0.42, 0.01]}
          >
            <meshStandardMaterial color="#f1eee8" roughness={0.55} />
          </RoundedBox>
        </group>
      </group>

      {/* === LEFT LEG & BOOT === */}
      <group ref={leftLegRef} position={[-0.17, -0.2, 0]}>
        <mesh position={[0, -0.26, 0]}>
          <capsuleGeometry args={[0.135, 0.34, 12, 20]} />
          <meshStandardMaterial {...suitMatProps} />
        </mesh>
        {/* Red knee strap */}
        <mesh position={[0, -0.5, 0]}>
          <cylinderGeometry args={[0.132, 0.132, 0.055, 22]} />
          <meshStandardMaterial color="#c81e1e" roughness={0.45} />
        </mesh>
        {/* Lower leg */}
        <group position={[0, -0.54, 0]} rotation={[-0.12, 0, 0]}>
          <mesh position={[0, -0.22, 0]}>
            <capsuleGeometry args={[0.122, 0.32, 12, 20]} />
            <meshStandardMaterial {...suitMatProps} />
          </mesh>
          {/* Boot */}
          <RoundedBox
            args={[0.2, 0.15, 0.3]}
            radius={0.055}
            smoothness={3}
            position={[0, -0.46, 0.05]}
          >
            <meshStandardMaterial color="#e0dbd1" roughness={0.6} />
          </RoundedBox>
        </group>
      </group>

      {/* === RIGHT LEG & BOOT === */}
      <group ref={rightLegRef} position={[0.17, -0.2, 0]}>
        <mesh position={[0, -0.26, 0]}>
          <capsuleGeometry args={[0.135, 0.34, 12, 20]} />
          <meshStandardMaterial {...suitMatProps} />
        </mesh>
        {/* Red knee strap */}
        <mesh position={[0, -0.5, 0]}>
          <cylinderGeometry args={[0.132, 0.132, 0.055, 22]} />
          <meshStandardMaterial color="#c81e1e" roughness={0.45} />
        </mesh>
        <group position={[0, -0.54, 0]} rotation={[-0.08, 0, 0]}>
          <mesh position={[0, -0.22, 0]}>
            <capsuleGeometry args={[0.122, 0.32, 12, 20]} />
            <meshStandardMaterial {...suitMatProps} />
          </mesh>
          <RoundedBox
            args={[0.2, 0.15, 0.3]}
            radius={0.055}
            smoothness={3}
            position={[0, -0.46, 0.05]}
          >
            <meshStandardMaterial color="#e0dbd1" roughness={0.6} />
          </RoundedBox>
        </group>
      </group>
    </group>
  );
}
