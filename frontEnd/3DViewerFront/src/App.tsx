import { useState, useCallback } from 'react';
import { Sidebar } from './components/Sidebar/Sidebar';
import { ToastContainer } from 'react-toastify';
import { ModelViewer } from './components/ModelViewer';
import { type ModelInfo } from './types/ModelInfo';
import { defaultModelInfo } from './types/ModelInfo'; 

function App() {
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [modelInfo, setModelInfo] = useState<ModelInfo>(defaultModelInfo);

  const handleFileUpload = useCallback((file: File) => {
    setUploadedFile(file);
    setModelInfo(defaultModelInfo);
  }, []);

  const handleModelInfoUpdate = useCallback((info: ModelInfo) => {
    setModelInfo(info);
  }, []);

  return (
    <div className="flex h-screen bg-gray-900 text-white">
      <Sidebar onFileUpload={handleFileUpload} uploadedFile={uploadedFile} modelInfo={modelInfo} />
      <ToastContainer position="top-center" />
      <ModelViewer uploadedFile={uploadedFile} onModelInfoUpdate={handleModelInfoUpdate} />
    </div>
  );
}

export default App;
