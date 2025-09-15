import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { Model } from './Model';
import { type ModelInfo } from '../types/ModelInfo';

interface ModelViewerProps {
  uploadedFile: File | null;
  onModelInfoUpdate?: (info: ModelInfo) => void;
}

function ModelViewer({ uploadedFile, onModelInfoUpdate }: ModelViewerProps) {
  return (
    <main className="flex-1">
      <Canvas>
        <ambientLight intensity={0.5} />
        <directionalLight color="white" position={[5, 5, 5]} intensity={1} />
        <Suspense fallback={null}>
          {uploadedFile ? (
            <Model file={uploadedFile} onModelInfoUpdate={onModelInfoUpdate} />
          ) : (
            <mesh>
              <boxGeometry args={[2, 2, 2]} />
              <meshStandardMaterial color="orange" />
            </mesh>
          )}
        </Suspense>
        <OrbitControls />
      </Canvas>
    </main>
  );
}

export { ModelViewer };