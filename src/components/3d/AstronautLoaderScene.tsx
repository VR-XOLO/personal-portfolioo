import { Canvas } from '@react-three/fiber';
import { Environment, Lightformer, Sparkles } from '@react-three/drei';
import { AstronautModel } from './AstronautModel';

interface AstronautLoaderSceneProps {
  reducedMotion: boolean;
}

/**
 * Isolated 3D WebGL scene for the SpaceLoader featuring the floating EVA Astronaut,
 * studio/cosmic environment reflections for the gold visor, and drifting starlight.
 */
export default function AstronautLoaderScene({ reducedMotion }: AstronautLoaderSceneProps) {
  return (
    <div className="h-full w-full" aria-hidden="true">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0.15, 4.35], fov: 40 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'default' }}
      >
        <ambientLight intensity={0.6} color="#dbeafe" />
        <directionalLight position={[4, 5, 5]} intensity={2.2} color="#fff7ed" />
        <directionalLight position={[-4, 1, -3]} intensity={1.15} color="#6366f1" />
        <pointLight position={[2.5, -1.5, 3]} intensity={1.1} color="#38bdf8" />

        {/* Procedural studio environment reflections so the copper-gold visor gleams */}
        <Environment resolution={128}>
          <Lightformer
            form="ring"
            intensity={2.4}
            color="#fff7ed"
            position={[2, 2.5, 4]}
            scale={[4, 4, 1]}
          />
          <Lightformer
            form="rect"
            intensity={1.4}
            color="#38bdf8"
            position={[-4, 1, 2]}
            scale={[5, 3, 1]}
          />
          <Lightformer
            form="rect"
            intensity={1.1}
            color="#818cf8"
            position={[0, -4, 1]}
            scale={[6, 3, 1]}
          />
        </Environment>

        <AstronautModel reducedMotion={reducedMotion} />

        {!reducedMotion && (
          <Sparkles
            count={48}
            scale={6}
            size={1.7}
            speed={0.45}
            opacity={0.7}
            color="#93c5fd"
          />
        )}
      </Canvas>
    </div>
  );
}
