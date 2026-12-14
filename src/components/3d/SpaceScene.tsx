import { Canvas } from '@react-three/fiber';
import { OrbitControls, Sparkles } from '@react-three/drei';
import { Planet } from './Planet';

interface SpaceSceneProps {
  reducedMotion: boolean;
  isConstrained: boolean;
}

/**
 * Isolated React Three Fiber canvas for the interactive draggable 3D ringed planet and space dust.
 */
export default function SpaceScene({ reducedMotion, isConstrained }: SpaceSceneProps) {
  return (
    <div className="h-full w-full cursor-grab active:cursor-grabbing" aria-hidden="true">
      <Canvas
        dpr={isConstrained ? [1, 1.2] : [1, 1.5]}
        camera={{ position: [0, 0.35, 7.6], fov: 44 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'default' }}
      >
        <ambientLight intensity={0.55} color="#cbd5e1" />
        <directionalLight position={[5, 3, 4]} intensity={2.2} color="#e0e7ff" />
        <pointLight position={[-5, -2, -3]} intensity={1.2} color="#38bdf8" />

        <Planet reducedMotion={reducedMotion} />

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          enableDamping
          dampingFactor={0.06}
          rotateSpeed={0.65}
          autoRotate={!reducedMotion}
          autoRotateSpeed={0.55}
        />

        {!reducedMotion && (
          <Sparkles
            count={isConstrained ? 28 : 60}
            scale={7.4}
            size={1.65}
            speed={0.24}
            opacity={0.6}
            color="#a5b4fc"
          />
        )}
      </Canvas>
    </div>
  );
}
