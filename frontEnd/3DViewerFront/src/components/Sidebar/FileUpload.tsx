import { DocumentArrowUpIcon } from '@heroicons/react/24/outline';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './styles.css';
import { FILE_UPLOAD_FAIL } from '../../constants';
import { useState } from 'react';

interface FileUploadProps {
  onFileUpload: (file: File) => void;
}

const FileUpload: React.FC<FileUploadProps> = ({ onFileUpload }) => {
  const [isDragging, setIsDragging] = useState(false);

  const validateAndUploadFile = (file: File) => {
    if (file.type === 'model/gltf-binary' || file.name.endsWith('.glb')) {
      onFileUpload(file);
    } else {
      toast.error(FILE_UPLOAD_FAIL, {
        className: 'toast-error',
      });
    }
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      validateAndUploadFile(file);
    }
  };

  const handleDragEnter = (e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragOver = (e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isDragging) setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();

    if (e.currentTarget === e.target) {
      setIsDragging(false);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const file = e.dataTransfer.files[0];
      validateAndUploadFile(file);
    }
  };

  return (
    <div className="sidebar-section">
      <div className="sidebar-section-title">File Upload</div>
      <label
        htmlFor="file-upload"
        className={`file-upload-label ${isDragging ? 'dragging' : ''}`}
        onDragEnter={handleDragEnter}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <div className="flex flex-col items-center">
          <DocumentArrowUpIcon className="size-12" />
          <span className="mt-2">
            {isDragging ? 'Drop to upload' : 'Upload / Drag & Drop *.glb file'}
          </span>
        </div>
        <input
          id="file-upload"
          name="file-upload"
          type="file"
          className="sr-only"
          tabIndex={-1}
          accept=".glb,model/gltf-binary"
          onChange={handleFileChange}
        />
      </label>
    </div>
  );
};

export { FileUpload };
