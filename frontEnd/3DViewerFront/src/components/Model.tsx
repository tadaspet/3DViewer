import { useState, useEffect, useCallback, useRef, Suspense } from 'react';
import { useLoader } from '@react-three/fiber';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { type ModelInfo } from '../types/ModelInfo';
import { countVertices } from '../utils/modelAnalyzer';

interface ModelLoaderProps {
  url: string;
  onModelLoaded?: (info: ModelInfo) => void;
}

const ModelLoader = ({ url, onModelLoaded }: ModelLoaderProps) => {
  const gltf = useLoader(GLTFLoader, url);

  const modelLoadedRef = useRef(false);
  const prevUrlRef = useRef(url);

  useEffect(() => {
    if (prevUrlRef.current !== url) {
      modelLoadedRef.current = false;
      prevUrlRef.current = url;
    }
  }, [url]);

  useEffect(() => {
    if (gltf && onModelLoaded && !modelLoadedRef.current) {
      const modelInfo: ModelInfo = {
        images: gltf.parser?.json?.images ? gltf.parser.json.images.length || 0 : 0,
        materials: gltf.parser?.json?.materials ? gltf.parser.json.materials.length || 0 : 0,
        geometries: gltf.parser?.json?.meshes ? gltf.parser.json.meshes.length || 0 : 0,
        textures: gltf.parser?.json?.textures ? gltf.parser.json.textures.length : 0,
        animations: gltf.animations ? gltf.animations.length : 0,
        vertices: countVertices(gltf.scene),
        author: gltf.asset?.extras?.author || 'Unknown',
        sourceUrl: gltf.asset?.extras?.source || 'Unknown',
        title: gltf.asset?.extras?.title || 'Unknown',
      };

      modelLoadedRef.current = true;
      onModelLoaded(modelInfo);
    }
  }, [gltf, onModelLoaded, url]);

  return <primitive object={gltf.scene} position={[0, 0, 0]} />;
};

interface ModelProps {
  file: File;
  onModelInfoUpdate?: (info: ModelInfo) => void;
}

function Model({ file, onModelInfoUpdate }: ModelProps) {
  const [url, setUrl] = useState<string | null>(null);

  const handleModelLoaded = useCallback(
    (info: ModelInfo) => {
      if (onModelInfoUpdate) {
        onModelInfoUpdate(info);
      }
    },
    [onModelInfoUpdate],
  );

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
      <ModelLoader url={url} onModelLoaded={handleModelLoaded} />
    </Suspense>
  ) : null;
}

export { Model };
