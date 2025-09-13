import { useState, useEffect, Suspense } from 'react';
import { useLoader } from '@react-three/fiber';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const ModelLoader = ({ url }: { url: string }) => {
  const gltf = useLoader(GLTFLoader, url);
  return <primitive object={gltf.scene} position={[0, 0, 0]} />;
};

function Model({ file }: { file: File }) {
  const [url, setUrl] = useState<string | null>(null);

  useEffect(() => {
    let objectUrl: string | null = null;
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        const blob = new Blob([reader.result as ArrayBuffer], { type: file.type });
        objectUrl = URL.createObjectURL(blob);
        setUrl(objectUrl);
      };
      reader.readAsArrayBuffer(file);
    }

    return () => {
      if (objectUrl) {
        URL.revokeObjectURL(objectUrl);
      }
    };
  }, [file]);

  return url ? (
    <Suspense fallback={null}>
      <ModelLoader url={url} />
    </Suspense>
  ) : null;
}

export { Model };