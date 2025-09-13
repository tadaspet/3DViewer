import { useState, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { Sidebar } from './components/Sidebar/Sidebar';
import { ToastContainer } from 'react-toastify';
import { Model } from './components/Model';

function App() {
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);

  const handleFileUpload = (file: File) => {
    setUploadedFile(file);
  };

  return (
    <div className="flex h-screen bg-gray-900 text-white">
      <Sidebar onFileUpload={handleFileUpload} />
      <ToastContainer position="top-center" />
      {/* Main 3D Canvas */}
      <main className="flex-1">
        <Canvas>
          <ambientLight intensity={0.5} />
          <directionalLight color="white" position={[5, 5, 5]} intensity={1} />
          <Suspense fallback={null}>
            {uploadedFile ? (
              <Model file={uploadedFile} />
            ) : (
              <mesh>
                <boxGeometry args={[2, 2, 2]} />
              </mesh>
            )}
          </Suspense>
          <OrbitControls />
        </Canvas>
      </main>
    </div>
  );
}

export default App;
